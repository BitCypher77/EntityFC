'use server'

import { createClient } from '@/lib/supabase/server'

export async function getProducts(limit = 12, offset = 0) {
  const supabase = await createClient()
  const { data, error, count } = await supabase
    .from('products')
    .select('*, variants(*), categories(*), reviews(rating)', { count: 'exact' })
    .range(offset, offset + limit - 1)

  if (error) throw error
  return { products: data, total: count }
}

export async function getProductById(id: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select('*, variants(*), categories(*), reviews(*, profiles(full_name, avatar_url))')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export async function searchProducts(query: string, limit = 20) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select('*, variants(*), categories(*)')
    .ilike('name', `%${query}%`)
    .limit(limit)

  if (error) throw error
  return data
}

export async function getProductsByCategory(categoryId: string, limit = 12, offset = 0) {
  const supabase = await createClient()
  const { data, error, count } = await supabase
    .from('products')
    .select('*, variants(*)', { count: 'exact' })
    .eq('category_id', categoryId)
    .range(offset, offset + limit - 1)

  if (error) throw error
  return { products: data, total: count }
}

export async function getCategories() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('categories').select('*')

  if (error) throw error
  return data
}

export async function getAverageRating(productId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('reviews')
    .select('rating')
    .eq('product_id', productId)

  if (error) return 0
  if (!data || data.length === 0) return 0
  
  const avg = data.reduce((sum, r) => sum + r.rating, 0) / data.length
  return Math.round(avg * 10) / 10
}
