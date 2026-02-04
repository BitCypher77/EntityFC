'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { BarChart3, Box, ClipboardList, Users, MessageSquare, Settings, LogOut } from 'lucide-react'

const navItems = [
  { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  { label: 'Inventory', href: '/admin/inventory', icon: Box },
  { label: 'Orders', href: '/admin/orders-fulfillment', icon: ClipboardList },
  { label: 'Sellers', href: '/admin/sellers', icon: Users },
  { label: 'Support', href: '/admin/support', icon: MessageSquare },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className="w-64 bg-slate-900 border-r border-slate-800 min-h-screen p-6 fixed left-0 top-0 hidden lg:block"
    >
      {/* Logo */}
      <Link href="/admin" className="block mb-8">
        <div className="text-2xl font-bold text-blue-500">Admin</div>
      </Link>

      {/* Navigation */}
      <nav className="space-y-2 mb-8">
        {navItems.map(item => {
          const Icon = item.icon
          const isActive = pathname?.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-800 pt-6 space-y-2">
        <Link
          href="/admin/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 transition-all"
        >
          <Settings size={20} />
          <span className="text-sm font-medium">Settings</span>
        </Link>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-all">
          <LogOut size={20} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </motion.aside>
  )
}
