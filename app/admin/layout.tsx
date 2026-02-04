import React from "react"
import { AdminSidebar } from '@/components/admin/admin-sidebar'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="bg-slate-950 min-h-screen">
      <AdminSidebar />
      <div className="lg:ml-64">
        {children}
      </div>
    </div>
  )
}
