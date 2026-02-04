'use server'

import { createClient } from '@/lib/supabase/server'

// Retry helper with exponential backoff
async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries = 3,
  baseDelay = 1000
): Promise<T> {
  let lastError: Error | null = null

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn()
    } catch (error) {
      lastError = error as Error
      const status = (error as any)?.status
      
      // Only retry on 503 or 429 errors (Service Unavailable or Rate Limited)
      if (status !== 503 && status !== 429) {
        throw error
      }

      if (attempt < maxRetries - 1) {
        const delay = baseDelay * Math.pow(2, attempt)
        await new Promise(resolve => setTimeout(resolve, delay))
      }
    }
  }

  throw lastError
}

export async function getProducts(limit = 12, offset = 0) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data, error, count } = await supabase
      .from('products')
      .select('*, product_variants(*), categories(*)')
      .range(offset, offset + limit - 1)

    if (error) throw error
    return { products: data || [], total: count }
  })
}

export async function getProductById(id: string) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('products')
      .select('*, product_variants(*), categories(*)')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  })
}

export async function searchProducts(query: string, limit = 20) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('products')
      .select('*, product_variants(*), categories(*)')
      .ilike('name', `%${query}%`)
      .limit(limit)

    if (error) throw error
    return data || []
  })
}

export async function getProductsByCategory(categoryId: string, limit = 12, offset = 0) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data, error, count } = await supabase
      .from('products')
      .select('*, product_variants(*)', { count: 'exact' })
      .eq('category_id', categoryId)
      .range(offset, offset + limit - 1)

    if (error) throw error
    return { products: data || [], total: count }
  })
}

export async function getCategories() {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data, error } = await supabase.from('categories').select('*')

    if (error) throw error
    return data || []
  })
}

export async function getAverageRating(productId: string) {
  try {
    return await retryWithBackoff(async () => {
      const supabase = await createClient()
      const { data, error } = await supabase
        .from('reviews')
        .select('rating')
        .eq('product_id', productId)

      if (error) return 0
      if (!data || data.length === 0) return 0

      const avg = data.reduce((sum, r) => sum + r.rating, 0) / data.length
      return Math.round(avg * 10) / 10
    })
  } catch (error) {
    return 0
  }
}
