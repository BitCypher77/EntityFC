'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Store, TrendingUp, DollarSign, Users, Eye, Edit2, Ban, MoreVertical } from 'lucide-react'

const mockSellers = [
  { id: 1, name: 'Luxury Designer Depot', commission: 15, revenue: 45000, products: 234, rating: 4.8, status: 'active' },
  { id: 2, name: 'Premium Collections', commission: 12, revenue: 32000, products: 156, rating: 4.6, status: 'active' },
  { id: 3, name: 'Fashion Forward', commission: 18, revenue: 28000, products: 89, rating: 4.3, status: 'active' },
  { id: 4, name: 'Elite Boutique', commission: 15, revenue: 52000, products: 412, rating: 4.9, status: 'active' },
  { id: 5, name: 'Vintage Treasures', commission: 20, revenue: 15000, products: 45, rating: 4.1, status: 'suspended' },
]

export default function SellersPage() {
  const [selectedSeller, setSelectedSeller] = useState<typeof mockSellers[0] | null>(null)

  return (
    <div className="min-h-screen bg-slate-950 text-foreground p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Seller Management</h1>
          <p className="text-slate-400">Monitor and manage marketplace sellers</p>
        </motion.div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Sellers', value: mockSellers.length, icon: Store, color: 'text-blue-500' },
            { label: 'Total Revenue', value: `$${mockSellers.reduce((sum, s) => sum + s.revenue, 0).toLocaleString()}`, icon: DollarSign, color: 'text-green-500' },
            { label: 'Avg Commission', value: `${(mockSellers.reduce((sum, s) => sum + s.commission, 0) / mockSellers.length).toFixed(1)}%`, icon: TrendingUp, color: 'text-purple-500' },
            { label: 'Active Sellers', value: mockSellers.filter(s => s.status === 'active').length, icon: Users, color: 'text-orange-500' },
          ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-900 border border-slate-800 rounded-lg p-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <Icon className={`${stat.color} opacity-50`} size={20} />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Sellers List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-800/50">
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Seller Name</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Commission</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Revenue</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Products</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Rating</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Status</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockSellers.map((seller) => (
                  <tr key={seller.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 text-sm font-semibold">{seller.name}</td>
                    <td className="p-4 text-sm">{seller.commission}%</td>
                    <td className="p-4 text-sm">${seller.revenue.toLocaleString()}</td>
                    <td className="p-4 text-sm">{seller.products}</td>
                    <td className="p-4 text-sm flex items-center gap-1">
                      <span className="text-yellow-400">★</span>
                      <span>{seller.rating}</span>
                    </td>
                    <td className="p-4 text-sm">
                      <span className={`px-3 py-1 rounded text-xs font-semibold ${
                        seller.status === 'active'
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}>
                        {seller.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4 text-sm flex gap-2">
                      <button className="text-blue-500 hover:text-blue-400 transition-colors">
                        <Eye size={16} />
                      </button>
                      <button className="text-slate-400 hover:text-slate-300 transition-colors">
                        <Edit2 size={16} />
                      </button>
                      {seller.status === 'active' && (
                        <button className="text-red-500 hover:text-red-400 transition-colors">
                          <Ban size={16} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
