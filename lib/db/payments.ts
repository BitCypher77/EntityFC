'use server'

import { createClient } from '@/lib/supabase/server'

// M-PESA payment integration
export async function initiateM2PESAPayment(orderId: string, phone: string, amount: number) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: userError } = await supabase.auth.getUser()
    
    if (userError || !user) throw new Error('Unauthorized')

    // Call M-PESA STK Push or simulate payment
    const payload = {
      BusinessShortCode: process.env.MPESA_BUSINESS_CODE,
      Password: Buffer.from(`${process.env.MPESA_BUSINESS_CODE}${process.env.MPESA_PASSKEY}${getTimestamp()}`).toString('base64'),
      Timestamp: getTimestamp(),
      TransactionType: 'CustomerPayBillOnline',
      Amount: Math.round(amount),
      PartyA: phone,
      PartyB: process.env.MPESA_BUSINESS_CODE,
      PhoneNumber: phone,
      CallBackURL: `${process.env.NEXT_PUBLIC_BASE_URL}/api/mpesa-callback`,
      AccountReference: orderId,
      TransactionDesc: `Payment for order ${orderId}`,
    }

    const response = await fetch('https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${await getM2PESAAccessToken()}`,
      },
      body: JSON.stringify(payload),
    })

    const result = await response.json()

    // Store payment attempt in database
    const { error } = await supabase
      .from('payments')
      .insert([{
        order_id: orderId,
        user_id: user.id,
        amount,
        currency: 'KES',
        status: 'pending',
        payment_method: 'mpesa',
        phone_number: phone,
        mpesa_request_id: result.RequestId,
      }])

    if (error) throw error

    return { success: true, requestId: result.RequestId }
  } catch (error) {
    console.error('[v0] M-PESA payment error:', error)
    throw error
  }
}

export async function handleM2PESACallback(data: any) {
  const supabase = await createClient()
  
  const { Body } = data
  const { stkCallback } = Body

  if (stkCallback.ResultCode === 0) {
    // Payment successful
    const { error } = await supabase
      .from('payments')
      .update({ status: 'completed' })
      .eq('mpesa_request_id', stkCallback.MerchantRequestID)

    if (error) throw error
  } else {
    // Payment failed
    const { error } = await supabase
      .from('payments')
      .update({ status: 'failed', error_message: stkCallback.ResultDesc })
      .eq('mpesa_request_id', stkCallback.MerchantRequestID)

    if (error) throw error
  }
}

function getTimestamp() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hour = String(now.getHours()).padStart(2, '0')
  const minute = String(now.getMinutes()).padStart(2, '0')
  const second = String(now.getSeconds()).padStart(2, '0')
  return `${year}${month}${day}${hour}${minute}${second}`
}

async function getM2PESAAccessToken() {
  try {
    const auth = Buffer.from(`${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`).toString('base64')
    
    const response = await fetch('https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials', {
      headers: {
        'Authorization': `Basic ${auth}`,
      },
    })

    const result = await response.json()
    return result.access_token
  } catch (error) {
    console.error('[v0] Failed to get M-PESA access token:', error)
    throw error
  }
}

export async function convertCurrency(amount: number, fromCurrency: string, toCurrency: string) {
  const supabase = await createClient()

  if (fromCurrency === toCurrency) return amount

  const { data, error } = await supabase
    .from('exchange_rates')
    .select('rate')
    .eq('from_currency', fromCurrency)
    .eq('to_currency', toCurrency)
    .single()

  if (error) throw new Error('Currency conversion not available')
  
  return amount * data.rate
}
