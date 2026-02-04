'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Users, ShoppingCart, Package, AlertCircle } from 'lucide-react'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const mockAnalytics = {
  revenue: [
    { month: 'Jan', sales: 45000, refunds: 3200, net: 41800 },
    { month: 'Feb', sales: 52000, refunds: 2800, net: 49200 },
    { month: 'Mar', sales: 48000, refunds: 3500, net: 44500 },
    { month: 'Apr', sales: 61000, refunds: 2200, net: 58800 },
    { month: 'May', sales: 55000, refunds: 2900, net: 52100 },
    { month: 'Jun', sales: 67000, refunds: 1800, net: 65200 },
  ],
  categoryPerformance: [
    { category: 'Clothing', sales: 28000 },
    { category: 'Bags', sales: 22000 },
    { category: 'Shoes', sales: 19000 },
    { category: 'Accessories', sales: 15000 },
  ],
}

const stats = [
  { label: 'Total Revenue', value: '$328,500', change: '+12.5%', icon: TrendingUp, color: 'text-green-500' },
  { label: 'Total Orders', value: '2,847', change: '+8.2%', icon: ShoppingCart, color: 'text-blue-500' },
  { label: 'Active Users', value: '1,234', change: '+5.3%', icon: Users, color: 'text-purple-500' },
  { label: 'Inventory Items', value: '12,456', change: '-2.1%', icon: Package, color: 'text-orange-500' },
]

export default function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState('6m')

  return (
    <div className="min-h-screen bg-slate-950 text-foreground p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Analytics Dashboard</h1>
          <p className="text-slate-400">Real-time insights into your business performance</p>
        </motion.div>

        {/* Time Range Selector */}
        <div className="flex gap-2 mb-8">
          {['1w', '1m', '3m', '6m', '1y'].map(range => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded text-sm font-medium transition-all ${
                timeRange === range
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {range}
            </button>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-blue-500/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <Icon className={`${stat.color} opacity-50`} size={24} />
                </div>
                <p className="text-green-500 text-sm font-medium">{stat.change}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-lg p-6"
          >
            <h2 className="text-xl font-bold mb-4">Revenue Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={mockAnalytics.revenue}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Area type="monotone" dataKey="net" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Category Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-slate-900 border border-slate-800 rounded-lg p-6"
          >
            <h2 className="text-xl font-bold mb-4">Top Categories</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockAnalytics.categoryPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="category" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Bar dataKey="sales" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-900 border border-slate-800 rounded-lg p-6"
        >
          <h2 className="text-xl font-bold mb-4">Key Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 bg-slate-800/50 rounded">
              <AlertCircle size={20} className="text-yellow-500" />
              <div>
                <p className="text-sm text-slate-400">Avg Order Value</p>
                <p className="text-lg font-bold">$115.32</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-800/50 rounded">
              <BarChart3 size={20} className="text-green-500" />
              <div>
                <p className="text-sm text-slate-400">Conversion Rate</p>
                <p className="text-lg font-bold">3.24%</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-800/50 rounded">
              <TrendingUp size={20} className="text-blue-500" />
              <div>
                <p className="text-sm text-slate-400">Growth (YoY)</p>
                <p className="text-lg font-bold">+24.5%</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
