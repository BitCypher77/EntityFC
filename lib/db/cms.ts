'use server'

import { createClient } from '@/lib/supabase/server'
import { retryWithBackoff } from './retry-utils'

export async function getPosts(limit = 10, offset = 0) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data, error, count } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('status', 'published')
      .order('published_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) throw error
    return { posts: data || [], total: count }
  })
}

export async function getPostBySlug(slug: string) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()

    if (error) throw error
    return data
  })
}

export async function getPages() {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('cms_pages')
      .select('*')
      .eq('status', 'published')

    if (error) throw error
    return data || []
  })
}

export async function getPageBySlug(slug: string) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('cms_pages')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()

    if (error) throw error
    return data
  })
}

export async function createPost(post: any) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('blog_posts')
      .insert([post])
      .select()
      .single()

    if (error) throw error
    return data
  })
}

export async function updatePost(id: string, post: any) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { error } = await supabase
      .from('blog_posts')
      .update(post)
      .eq('id', id)

    if (error) throw error
  })
}

export async function deletePost(id: string) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { error } = await supabase
      .from('blog_posts')
      .delete()
      .eq('id', id)

    if (error) throw error
  })
}

export async function getSiteSettings() {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .limit(1)
      .single()

    if (error) return null
    return data
  })
}

export async function updateSiteSettings(settings: any) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { error } = await supabase
      .from('site_settings')
      .update(settings)
      .eq('id', settings.id)

    if (error) throw error
  })
}
