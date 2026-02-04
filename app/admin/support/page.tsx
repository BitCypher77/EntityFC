'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Clock, CheckCircle, AlertCircle, Search, Filter, Reply, Flag, Eye } from 'lucide-react'

const mockTickets = [
  { id: 'TKT-001', customer: 'Sarah Johnson', subject: 'Order delay inquiry', type: 'order', status: 'open', priority: 'high', created: '2026-02-04' },
  { id: 'TKT-002', customer: 'Emma Davis', subject: 'Product defect', type: 'product', status: 'in_progress', priority: 'critical', created: '2026-02-03' },
  { id: 'TKT-003', customer: 'Lisa Chen', subject: 'Payment issue', type: 'payment', status: 'resolved', priority: 'high', created: '2026-02-02' },
  { id: 'TKT-004', customer: 'Maria Garcia', subject: 'Return request', type: 'return', status: 'open', priority: 'medium', created: '2026-02-04' },
  { id: 'TKT-005', customer: 'James Wilson', subject: 'Shipping inquiry', type: 'shipping', status: 'in_progress', priority: 'medium', created: '2026-02-01' },
]

const priorityColors = {
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  low: 'bg-green-500/20 text-green-400 border-green-500/30',
}

const statusColors = {
  open: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  in_progress: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  resolved: 'bg-green-500/20 text-green-400 border-green-500/30',
}

export default function SupportPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')

  const filteredTickets = mockTickets.filter(ticket => {
    const matchesSearch = ticket.id.includes(searchTerm) || ticket.subject.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === 'all' || ticket.status === filter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen bg-slate-950 text-foreground p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Customer Support</h1>
          <p className="text-slate-400">Manage customer tickets and inquiries</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Tickets', count: mockTickets.length, icon: MessageSquare, color: 'text-blue-500' },
            { label: 'Open', count: mockTickets.filter(t => t.status === 'open').length, icon: Clock, color: 'text-orange-500' },
            { label: 'In Progress', count: mockTickets.filter(t => t.status === 'in_progress').length, icon: AlertCircle, color: 'text-purple-500' },
            { label: 'Resolved', count: mockTickets.filter(t => t.status === 'resolved').length, icon: CheckCircle, color: 'text-green-500' },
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
                    <p className="text-2xl font-bold">{stat.count}</p>
                  </div>
                  <Icon className={`${stat.color} opacity-50`} size={20} />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search tickets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded text-slate-200 placeholder-slate-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'open', 'in_progress', 'resolved'].map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded text-sm font-medium transition-all whitespace-nowrap ${
                  filter === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {status === 'in_progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Tickets Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-800/50">
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Ticket ID</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Customer</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Subject</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Priority</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Status</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Created</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTickets.map((ticket) => (
                  <tr key={ticket.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 text-sm font-mono text-blue-400">{ticket.id}</td>
                    <td className="p-4 text-sm">{ticket.customer}</td>
                    <td className="p-4 text-sm">{ticket.subject}</td>
                    <td className="p-4 text-sm">
                      <span className={`px-3 py-1 rounded text-xs font-semibold border ${priorityColors[ticket.priority as keyof typeof priorityColors]}`}>
                        {ticket.priority.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4 text-sm">
                      <span className={`px-3 py-1 rounded text-xs font-semibold border ${statusColors[ticket.status as keyof typeof statusColors]}`}>
                        {ticket.status === 'in_progress' ? 'IN PROGRESS' : ticket.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-slate-400">{ticket.created}</td>
                    <td className="p-4 text-sm flex gap-2">
                      <button className="text-blue-500 hover:text-blue-400 transition-colors">
                        <Eye size={16} />
                      </button>
                      <button className="text-green-500 hover:text-green-400 transition-colors">
                        <Reply size={16} />
                      </button>
                      <button className="text-red-500 hover:text-red-400 transition-colors">
                        <Flag size={16} />
                      </button>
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
