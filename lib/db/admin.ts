'use server'

import { createClient } from '@/lib/supabase/server'
import { retryWithBackoff } from './retry-utils'

export async function checkIsAdmin(userId: string) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single()

    if (error) return false
    return profile?.role === 'admin'
  })
}

export async function makeUserAdmin(userId: string) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user: currentUser } } = await supabase.auth.getUser()

    if (!currentUser) throw new Error('Not authenticated')

    // Check if current user is admin
    const isAdmin = await checkIsAdmin(currentUser.id)
    if (!isAdmin) throw new Error('Unauthorized')

    const { error } = await supabase
      .from('profiles')
      .update({ role: 'admin' })
      .eq('id', userId)

    if (error) throw error
  })
}

export async function removeAdminRole(userId: string) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data: { user: currentUser } } = await supabase.auth.getUser()

    if (!currentUser) throw new Error('Not authenticated')

    const isAdmin = await checkIsAdmin(currentUser.id)
    if (!isAdmin) throw new Error('Unauthorized')

    const { error } = await supabase
      .from('profiles')
      .update({ role: 'user' })
      .eq('id', userId)

    if (error) throw error
  })
}
