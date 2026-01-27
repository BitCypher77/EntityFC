'use server'

import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from './auth'

export async function getWishlistItems() {
  const user = await getCurrentUser()
  if (!user) throw new Error('Not authenticated')

  const supabase = await createClient()
  const { data, error } = await supabase
    .from('wishlist')
    .select('*, products(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function addToWishlist(productId: string) {
  const user = await getCurrentUser()
  if (!user) throw new Error('Not authenticated')

  const supabase = await createClient()
  const { data, error } = await supabase
    .from('wishlist')
    .insert([{ user_id: user.id, product_id: productId }])
    .select()
    .single()

  if (error && error.code !== '23505') throw error // 23505 is unique violation
  return data
}

export async function removeFromWishlist(wishlistId: string) {
  const user = await getCurrentUser()
  if (!user) throw new Error('Not authenticated')

  const supabase = await createClient()
  const { error } = await supabase
    .from('wishlist')
    .delete()
    .eq('id', wishlistId)
    .eq('user_id', user.id)

  if (error) throw error
}

export async function isProductInWishlist(productId: string) {
  const user = await getCurrentUser()
  if (!user) return false

  const supabase = await createClient()
  const { data } = await supabase
    .from('wishlist')
    .select('id')
    .eq('user_id', user.id)
    .eq('product_id', productId)
    .single()

  return !!data
}
