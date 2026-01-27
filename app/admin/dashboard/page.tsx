'use client'

import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Users, Package, DollarSign, TrendingUp } from 'lucide-react'

const dashboardData = [
  { month: 'Jan', sales: 4000, orders: 24, revenue: 2400 },
  { month: 'Feb', sales: 3000, orders: 21, revenue: 2210 },
  { month: 'Mar', sales: 2000, orders: 29, revenue: 2290 },
  { month: 'Apr', sales: 2780, orders: 20, revenue: 2000 },
  { month: 'May', sales: 1890, orders: 25, revenue: 2181 },
  { month: 'Jun', sales: 2390, orders: 27, revenue: 2500 },
]

const stats = [
  { label: 'Total Orders', value: '142', icon: Package, change: '+12%' },
  { label: 'Total Revenue', value: '$15,230', icon: DollarSign, change: '+8%' },
  { label: 'Active Users', value: '1,203', icon: Users, change: '+5%' },
  { label: 'Conversion Rate', value: '3.24%', icon: TrendingUp, change: '+2.3%' },
]

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="font-serif text-4xl mb-12">Admin Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-secondary p-6 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-muted-foreground">{stat.label}</h3>
                  <Icon size={20} className="text-accent" />
                </div>
                <p className="font-serif text-2xl mb-2">{stat.value}</p>
                <p className="text-sm text-accent font-medium">{stat.change} from last month</p>
              </div>
            )
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Sales Chart */}
          <div className="bg-secondary p-6 rounded-lg border border-border">
            <h2 className="font-serif text-xl mb-6">Sales Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dashboardData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)' }} />
                <Legend />
                <Bar dataKey="sales" fill="var(--color-accent)" />
                <Bar dataKey="orders" fill="var(--color-foreground)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue Chart */}
          <div className="bg-secondary p-6 rounded-lg border border-border">
            <h2 className="font-serif text-xl mb-6">Revenue Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dashboardData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)' }} />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="var(--color-accent)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-secondary p-6 rounded-lg border border-border">
          <h2 className="font-serif text-xl mb-6">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left py-3 px-4 font-medium">Order ID</th>
                  <th className="text-left py-3 px-4 font-medium">Customer</th>
                  <th className="text-left py-3 px-4 font-medium">Amount</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5].map((i) => (
                  <tr key={i} className="border-b border-border hover:bg-background transition">
                    <td className="py-3 px-4 font-mono text-xs">#ORD-000{i}</td>
                    <td className="py-3 px-4">Customer {i}</td>
                    <td className="py-3 px-4 font-serif">${(Math.random() * 5000).toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded text-xs font-medium ${
                        i % 3 === 0 ? 'bg-accent/20 text-accent' :
                        i % 3 === 1 ? 'bg-blue-500/20 text-blue-600' :
                        'bg-yellow-500/20 text-yellow-600'
                      }`}>
                        {i % 3 === 0 ? 'Delivered' : i % 3 === 1 ? 'Shipped' : 'Pending'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">2024-01-{String(10 + i).padStart(2, '0')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
