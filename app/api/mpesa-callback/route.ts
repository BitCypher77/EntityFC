import { NextRequest, NextResponse } from 'next/server'
import { handleM2PESACallback } from '@/lib/db/payments'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    await handleM2PESACallback(body)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[v0] M-PESA callback error:', error)
    return NextResponse.json({ error: 'Callback processing failed' }, { status: 500 })
  }
}
