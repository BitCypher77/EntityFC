'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Package, TrendingDown, Search, Filter, Edit2, Trash2 } from 'lucide-react'

const mockInventory = [
  { id: 1, sku: 'VAL-001', name: 'Embroidered Silk Dress', stock: 12, lowThreshold: 20, status: 'low', price: 2890 },
  { id: 2, sku: 'BAL-002', name: 'Le Cagole Bag', stock: 45, lowThreshold: 15, status: 'normal', price: 1650 },
  { id: 3, sku: 'BOT-003', name: 'Leather Pumps', stock: 8, lowThreshold: 10, status: 'critical', price: 1100 },
  { id: 4, sku: 'MAX-004', name: 'Cashmere Coat', stock: 3, lowThreshold: 5, status: 'critical', price: 3450 },
  { id: 5, sku: 'GUC-005', name: 'GG Marmont Bag', stock: 28, lowThreshold: 15, status: 'normal', price: 1890 },
]

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')

  const filteredItems = mockInventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === 'all' || item.status === filter
    return matchesSearch && matchesFilter
  })

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'critical': return 'bg-red-500/20 text-red-400 border border-red-500/30'
      case 'low': return 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
      default: return 'bg-green-500/20 text-green-400 border border-green-500/30'
    }
  }

  const criticalCount = mockInventory.filter(i => i.status === 'critical').length
  const lowCount = mockInventory.filter(i => i.status === 'low').length

  return (
    <div className="min-h-screen bg-slate-950 text-foreground p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Inventory Management</h1>
          <p className="text-slate-400">Monitor and manage your product stock</p>
        </motion.div>

        {/* Alerts */}
        {(criticalCount > 0 || lowCount > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900 border border-red-500/30 rounded-lg p-4 mb-6 flex items-center gap-3"
          >
            <AlertTriangle className="text-red-500 flex-shrink-0" />
            <div>
              <p className="font-semibold">Stock Alerts</p>
              <p className="text-sm text-slate-400">{criticalCount} items critical • {lowCount} items low</p>
            </div>
          </motion.div>
        )}

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search by name or SKU..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded text-slate-200 placeholder-slate-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'normal', 'low', 'critical'].map(status => (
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

        {/* Inventory Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-800/50">
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">SKU</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Product</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Price</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Current Stock</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Threshold</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Status</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item, index) => (
                  <tr key={item.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 text-sm font-mono text-slate-300">{item.sku}</td>
                    <td className="p-4 text-sm">{item.name}</td>
                    <td className="p-4 text-sm">${item.price.toLocaleString()}</td>
                    <td className="p-4 text-sm font-semibold">{item.stock} units</td>
                    <td className="p-4 text-sm text-slate-400">{item.lowThreshold} units</td>
                    <td className="p-4 text-sm">
                      <span className={`px-3 py-1 rounded text-xs font-semibold ${getStatusColor(item.status)}`}>
                        {item.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4 text-sm flex gap-2">
                      <button className="text-blue-500 hover:text-blue-400 transition-colors">
                        <Edit2 size={16} />
                      </button>
                      <button className="text-red-500 hover:text-red-400 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-900 border border-slate-800 rounded-lg p-6"
          >
            <p className="text-slate-400 text-sm mb-2">Total Items</p>
            <p className="text-3xl font-bold">{mockInventory.length}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-900 border border-slate-800 rounded-lg p-6"
          >
            <p className="text-slate-400 text-sm mb-2">Total Value</p>
            <p className="text-3xl font-bold">${mockInventory.reduce((sum, item) => sum + (item.stock * item.price), 0).toLocaleString()}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-slate-900 border border-slate-800 rounded-lg p-6"
          >
            <p className="text-slate-400 text-sm mb-2">Avg Stock Level</p>
            <p className="text-3xl font-bold">{(mockInventory.reduce((sum, item) => sum + item.stock, 0) / mockInventory.length).toFixed(0)}</p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
