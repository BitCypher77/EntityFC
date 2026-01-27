'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import { useState } from 'react'

export default function OrderManagementPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const orders = [
    { id: 'ORD-0001', customer: 'Sarah Johnson', items: 3, total: '$1,250', status: 'delivered', date: '2024-01-20' },
    { id: 'ORD-0002', customer: 'Emma Williams', items: 2, total: '$895', status: 'shipped', date: '2024-01-19' },
    { id: 'ORD-0003', customer: 'Olivia Brown', items: 4, total: '$2,150', status: 'pending', date: '2024-01-18' },
    { id: 'ORD-0004', customer: 'Sophia Davis', items: 1, total: '$750', status: 'delivered', date: '2024-01-17' },
    { id: 'ORD-0005', customer: 'Isabella Miller', items: 5, total: '$1,580', status: 'shipped', date: '2024-01-16' },
  ]

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-8">Order Management</h1>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  type="text"
                  placeholder="Search by order ID or customer..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
            </select>
          </div>

          {/* Orders Table */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-border bg-secondary/50">
                    <tr>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground">Order ID</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground">Customer</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground">Items</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground">Total</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground">Status</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground">Date</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="border-b border-border hover:bg-secondary/50 transition">
                        <td className="py-4 px-6 font-mono text-xs text-foreground">{order.id}</td>
                        <td className="py-4 px-6 font-medium text-foreground">{order.customer}</td>
                        <td className="py-4 px-6 text-foreground">{order.items}</td>
                        <td className="py-4 px-6 font-serif font-medium text-foreground">{order.total}</td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 rounded text-xs font-medium ${
                            order.status === 'delivered' ? 'bg-accent/20 text-accent' :
                            order.status === 'shipped' ? 'bg-blue-500/20 text-blue-600' :
                            'bg-yellow-500/20 text-yellow-600'
                          }`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-muted-foreground">{order.date}</td>
                        <td className="py-4 px-6">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
