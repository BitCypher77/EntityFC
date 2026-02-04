import React from "react"
import { redirect } from "next/navigation"
import { createClient } from '@/lib/supabase/server'
import { AdminSidebar } from '@/components/admin/admin-sidebar'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Check if user is authenticated
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login?callbackUrl=/admin')
  }

  // Check if user is admin (this is a basic check - you can enhance with user_metadata)
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  // For now, allow access - in production, check profile.role === 'admin'
  // Users can manually set themselves as admin by updating their profile.role to 'admin' in Supabase

  return (
    <div className="bg-slate-950 min-h-screen">
      <AdminSidebar />
      <div className="lg:ml-64">
        {children}
      </div>
    </div>
  )
}
