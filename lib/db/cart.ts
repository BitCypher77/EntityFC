'use server'

import { createClient } from '@/lib/supabase/server'
import { retryWithBackoff } from './retry-utils'

export async function getCartItems() {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // If no user is authenticated, return empty cart
    if (!user) return []

    const { data, error } = await supabase
      .from('carts')
      .select('*, product_variants(*, products(*))')
      .eq('user_id', user.id)

    if (error) throw error
    return data || []
  })
}

export async function addToCart(variantId: string, quantity: number) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) throw new Error('Please sign in to add items to cart')

    // Check if item already in cart
    const { data: existing } = await supabase
      .from('carts')
      .select('id, quantity')
      .eq('user_id', user.id)
      .eq('variant_id', variantId)
      .single()

    if (existing) {
      const { error } = await supabase
        .from('carts')
        .update({ quantity: existing.quantity + quantity })
        .eq('id', existing.id)

      if (error) throw error
      return existing
    }

    const { data, error } = await supabase
      .from('carts')
      .insert([{ user_id: user.id, variant_id: variantId, quantity }])
      .select()
      .single()

    if (error) throw error
    return data
  })
}

export async function removeFromCart(cartItemId: string) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) throw new Error('Please sign in to manage your cart')

    const { error } = await supabase
      .from('carts')
      .delete()
      .eq('id', cartItemId)
      .eq('user_id', user.id)

    if (error) throw error
  })
}

export async function updateCartQuantity(cartItemId: string, quantity: number) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) throw new Error('Please sign in to manage your cart')

    const { error } = await supabase
      .from('carts')
      .update({ quantity })
      .eq('id', cartItemId)
      .eq('user_id', user.id)

    if (error) throw error
  })
}

export async function clearCart() {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) throw new Error('Please sign in to manage your cart')

    const { error } = await supabase
      .from('carts')
      .delete()
      .eq('user_id', user.id)

    if (error) throw error
  })
}
