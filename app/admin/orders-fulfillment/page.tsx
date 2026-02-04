'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Package, Clock, CheckCircle, Truck, AlertCircle, Search, Filter, Eye, Printer } from 'lucide-react'

const mockOrders = [
  { id: 'ORD-001', customer: 'Sarah Johnson', items: 3, total: 4520, status: 'pending', date: '2026-02-04', shipping: 'Awaiting' },
  { id: 'ORD-002', customer: 'Emma Davis', items: 1, total: 2890, status: 'processing', date: '2026-02-03', shipping: 'Ready to Ship' },
  { id: 'ORD-003', customer: 'Lisa Chen', items: 2, total: 3780, status: 'shipped', date: '2026-02-02', shipping: 'In Transit' },
  { id: 'ORD-004', customer: 'Maria Garcia', items: 1, total: 1650, status: 'delivered', date: '2026-02-01', shipping: 'Delivered' },
  { id: 'ORD-005', customer: 'James Wilson', items: 4, total: 5890, status: 'pending', date: '2026-02-04', shipping: 'Processing' },
]

const statusColors = {
  pending: { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30', icon: Clock },
  processing: { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30', icon: Package },
  shipped: { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/30', icon: Truck },
  delivered: { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30', icon: CheckCircle },
}

export default function OrderFulfillmentPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.id.includes(searchTerm) || order.customer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === 'all' || order.status === filter
    return matchesSearch && matchesFilter
  })

  const getStatusInfo = (status: string) => {
    const info = statusColors[status as keyof typeof statusColors]
    const Icon = info.icon
    return { ...info, Icon }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-foreground p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Order Fulfillment</h1>
          <p className="text-slate-400">Manage and track orders from processing to delivery</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Pending', count: mockOrders.filter(o => o.status === 'pending').length, color: 'text-yellow-500' },
            { label: 'Processing', count: mockOrders.filter(o => o.status === 'processing').length, color: 'text-blue-500' },
            { label: 'Shipped', count: mockOrders.filter(o => o.status === 'shipped').length, color: 'text-purple-500' },
            { label: 'Delivered', count: mockOrders.filter(o => o.status === 'delivered').length, color: 'text-green-500' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-900 border border-slate-800 rounded-lg p-4"
            >
              <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.count}</p>
            </motion.div>
          ))}
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search by order ID or customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded text-slate-200 placeholder-slate-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'pending', 'processing', 'shipped', 'delivered'].map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded text-sm font-medium transition-all ${
                  filter === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Orders Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-800/50">
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Order ID</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Customer</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Items</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Total</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Date</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Status</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Shipping</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => {
                  const statusInfo = getStatusInfo(order.status)
                  return (
                    <tr key={order.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                      <td className="p-4 text-sm font-mono text-blue-400">{order.id}</td>
                      <td className="p-4 text-sm">{order.customer}</td>
                      <td className="p-4 text-sm text-slate-300">{order.items} items</td>
                      <td className="p-4 text-sm font-semibold">${order.total.toLocaleString()}</td>
                      <td className="p-4 text-sm text-slate-400">{order.date}</td>
                      <td className="p-4 text-sm">
                        <span className={`px-3 py-1 rounded text-xs font-semibold ${statusInfo.bg} ${statusInfo.text} border ${statusInfo.border} flex items-center gap-2 w-fit`}>
                          <statusInfo.Icon size={14} />
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-slate-300">{order.shipping}</td>
                      <td className="p-4 text-sm flex gap-2">
                        <button className="text-blue-500 hover:text-blue-400 transition-colors">
                          <Eye size={16} />
                        </button>
                        <button className="text-slate-400 hover:text-slate-300 transition-colors">
                          <Printer size={16} />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
