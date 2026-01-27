'use server'

import { createClient } from '@/lib/supabase/server'

export async function getCartItems() {
  const supabase = await createClient()
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  
  if (userError || !user) throw new Error('Unauthorized')

  const { data, error } = await supabase
    .from('cart')
    .select('*, product_variants(*, products(*))')
    .eq('user_id', user.id)

  if (error) throw error
  return data
}

export async function addToCart(variantId: string, quantity: number) {
  const supabase = await createClient()
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  
  if (userError || !user) throw new Error('Unauthorized')

  // Check if item already in cart
  const { data: existing } = await supabase
    .from('cart')
    .select('id, quantity')
    .eq('user_id', user.id)
    .eq('variant_id', variantId)
    .single()

  if (existing) {
    const { error } = await supabase
      .from('cart')
      .update({ quantity: existing.quantity + quantity })
      .eq('id', existing.id)
    
    if (error) throw error
    return existing
  }

  const { data, error } = await supabase
    .from('cart')
    .insert([{ user_id: user.id, variant_id: variantId, quantity }])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function removeFromCart(cartItemId: string) {
  const supabase = await createClient()
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  
  if (userError || !user) throw new Error('Unauthorized')

  const { error } = await supabase
    .from('cart')
    .delete()
    .eq('id', cartItemId)
    .eq('user_id', user.id)

  if (error) throw error
}

export async function updateCartQuantity(cartItemId: string, quantity: number) {
  const supabase = await createClient()
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  
  if (userError || !user) throw new Error('Unauthorized')

  const { error } = await supabase
    .from('cart')
    .update({ quantity })
    .eq('id', cartItemId)
    .eq('user_id', user.id)

  if (error) throw error
}

export async function clearCart() {
  const supabase = await createClient()
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  
  if (userError || !user) throw new Error('Unauthorized')

  const { error } = await supabase
    .from('cart')
    .delete()
    .eq('user_id', user.id)

  if (error) throw error
}
