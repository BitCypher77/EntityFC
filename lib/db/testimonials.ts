'use server'

import { createClient } from '@/lib/supabase/server'
import { retryWithBackoff } from './retry-utils'

export async function getTestimonials(limit = 12) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('status', 'published')
      .limit(limit)

    if (error) throw error
    return data || []
  })
}

export async function createTestimonial(testimonial: any) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) throw new Error('Unauthorized')

    const { data, error } = await supabase
      .from('testimonials')
      .insert([{ ...testimonial, user_id: user.id, status: 'pending' }])
      .select()
      .single()

    if (error) throw error
    return data
  })
}

export async function approveTestimonial(id: string) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { error } = await supabase
      .from('testimonials')
      .update({ status: 'published' })
      .eq('id', id)

    if (error) throw error
  })
}

export async function deleteTestimonial(id: string) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { error } = await supabase
      .from('testimonials')
      .delete()
      .eq('id', id)

    if (error) throw error
  })
}
