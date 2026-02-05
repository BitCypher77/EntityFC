'use server'

import { createClient } from '@/lib/supabase/server'
import { retryWithBackoff } from './retry-utils'

export async function submitContactForm(data: {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
}) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: submission, error } = await supabase
      .from('contact_submissions')
      .insert([{ ...data, status: 'new', created_at: new Date() }])
      .select()
      .single()

    if (error) throw error
    return submission
  })
}

export async function getContactSubmissions(limit = 50) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('contact_submissions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) throw error
    return data || []
  })
}

export async function updateSubmissionStatus(id: string, status: string) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { error } = await supabase
      .from('contact_submissions')
      .update({ status })
      .eq('id', id)

    if (error) throw error
  })
}
