'use client';

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AdminDashboard() {
  const shortcuts = [
    { label: 'Analytics', href: '/admin/analytics', desc: 'View business metrics' },
    { label: 'Inventory', href: '/admin/inventory', desc: 'Manage stock levels' },
    { label: 'Orders', href: '/admin/orders-fulfillment', desc: 'Process shipments' },
    { label: 'Sellers', href: '/admin/sellers', desc: 'Manage marketplace sellers' },
    { label: 'Support', href: '/admin/support', desc: 'Customer inquiries' },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-foreground p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-slate-400 mb-12">Welcome to the operations center</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {shortcuts.map((shortcut, index) => (
            <Link
              key={shortcut.href}
              href={shortcut.href}
              className="group"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-blue-500/50 transition-colors cursor-pointer"
              >
                <h3 className="font-semibold text-lg mb-1 group-hover:text-blue-400 transition-colors">{shortcut.label}</h3>
                <p className="text-sm text-slate-400">{shortcut.desc}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
