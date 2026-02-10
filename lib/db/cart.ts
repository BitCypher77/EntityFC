'use server'

import { createClient } from '@/lib/supabase/server'
import { retryWithBackoff } from './retry-utils'

export async function getCartItems() {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // If no user is authenticated, return empty cart
    if (!user) return []

    // First, get or create user's cart
    let { data: cart, error: cartError } = await supabase
      .from('carts')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (cartError && cartError.code !== 'PGRST116') throw cartError

    if (!cart) {
      const { data: newCart, error: createError } = await supabase
        .from('carts')
        .insert([{ user_id: user.id }])
        .select('id')
        .single()

      if (createError) throw createError
      cart = newCart
    }

    // Now get cart items with product variants
    const { data, error } = await supabase
      .from('cart_items')
      .select('*, product_variants(*, products(*))')
      .eq('cart_id', cart.id)

    if (error) throw error
    return data || []
  })
}

export async function addToCart(variantId: string, quantity: number) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) throw new Error('Please sign in to add items to cart')

    // Get or create user's cart
    let { data: cart, error: cartError } = await supabase
      .from('carts')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (cartError && cartError.code !== 'PGRST116') throw cartError

    if (!cart) {
      const { data: newCart, error: createError } = await supabase
        .from('carts')
        .insert([{ user_id: user.id }])
        .select('id')
        .single()

      if (createError) throw createError
      cart = newCart
    }

    // Get product variant to get price and product_id
    const { data: variant, error: variantError } = await supabase
      .from('product_variants')
      .select('price, product_id')
      .eq('id', variantId)
      .single()

    if (variantError) throw variantError

    // Check if item already in cart
    const { data: existing } = await supabase
      .from('cart_items')
      .select('id, quantity')
      .eq('cart_id', cart.id)
      .eq('variant_id', variantId)
      .single()

    if (existing) {
      const { error } = await supabase
        .from('cart_items')
        .update({ quantity: existing.quantity + quantity })
        .eq('id', existing.id)

      if (error) throw error
      return existing
    }

    const { data, error } = await supabase
      .from('cart_items')
      .insert([{
        cart_id: cart.id,
        variant_id: variantId,
        product_id: variant.product_id,
        quantity,
        unit_price: variant.price
      }])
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
      .from('cart_items')
      .delete()
      .eq('id', cartItemId)

    if (error) throw error
  })
}

export async function updateCartQuantity(cartItemId: string, quantity: number) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) throw new Error('Please sign in to manage your cart')

    const { error } = await supabase
      .from('cart_items')
      .update({ quantity })
      .eq('id', cartItemId)

    if (error) throw error
  })
}

export async function clearCart() {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) throw new Error('Please sign in to manage your cart')

    // Get user's cart
    const { data: cart, error: cartError } = await supabase
      .from('carts')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (cartError && cartError.code !== 'PGRST116') throw cartError
    if (!cart) return

    // Delete all cart items
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('cart_id', cart.id)

    if (error) throw error
  })
}
