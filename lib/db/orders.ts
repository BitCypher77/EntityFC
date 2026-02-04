'use server'

import { createClient } from '@/lib/supabase/server'
import { retryWithBackoff } from './retry-utils'

export async function createOrder(items: any[], shippingAddress: string, currency = 'USD') {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user }, error: userError } = await supabase.auth.getUser()

    if (userError || !user) throw new Error('Unauthorized')

    // Calculate total
    let total = 0
    for (const item of items) {
      total += item.product_variants.price * item.quantity
    }

    const { data, error } = await supabase
      .from('orders')
      .insert([{
        user_id: user.id,
        total_amount: total,
        currency,
        status: 'pending',
        shipping_address: shippingAddress,
      }])
      .select()
      .single()

    if (error) throw error

    // Add order items
    const orderItems = items.map(item => ({
      order_id: data.id,
      variant_id: item.variant_id,
      quantity: item.quantity,
      price: item.product_variants.price,
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems)

    if (itemsError) throw itemsError

    return data
  })
}

export async function getOrders(userId: string) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user }, error: userError } = await supabase.auth.getUser()

    if (userError || !user) throw new Error('Unauthorized')

    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*, product_variants(*, products(*)))')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
  })
}

export async function getOrderById(orderId: string) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user }, error: userError } = await supabase.auth.getUser()

    if (userError || !user) throw new Error('Unauthorized')

    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*, product_variants(*, products(*)))')
      .eq('id', orderId)
      .eq('user_id', user.id)
      .single()

    if (error) throw error
    return data
  })
}

export async function updateOrderStatus(orderId: string, status: string) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user }, error: userError } = await supabase.auth.getUser()

    if (userError || !user) throw new Error('Unauthorized')

    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId)
      .eq('user_id', user.id)

    if (error) throw error
  })
}
