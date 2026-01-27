'use client'

import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Users, Package, DollarSign, TrendingUp, ShoppingCart, Eye } from 'lucide-react'

const dashboardData = [
  { month: 'Jan', sales: 4000, orders: 24, revenue: 2400 },
  { month: 'Feb', sales: 3000, orders: 21, revenue: 2210 },
  { month: 'Mar', sales: 2000, orders: 29, revenue: 2290 },
  { month: 'Apr', sales: 2780, orders: 20, revenue: 2000 },
  { month: 'May', sales: 1890, orders: 25, revenue: 2181 },
  { month: 'Jun', sales: 2390, orders: 27, revenue: 2500 },
]

const categoryData = [
  { name: 'Clothing', value: 35 },
  { name: 'Shoes', value: 25 },
  { name: 'Bags', value: 20 },
  { name: 'Accessories', value: 20 },
]

const COLORS = ['#C4A57B', '#E8DCC8', '#F5E6D3', '#D4A574']

const stats = [
  { label: 'Total Orders', value: '1,242', icon: ShoppingCart, change: '+12%', trend: 'up' },
  { label: 'Total Revenue', value: '$152,300', icon: DollarSign, change: '+8%', trend: 'up' },
  { label: 'Active Users', value: '12,034', icon: Users, change: '+5%', trend: 'up' },
  { label: 'Product Views', value: '482,900', icon: Eye, change: '+18%', trend: 'up' },
]

const recentOrders = [
  { id: 'ORD-0001', customer: 'Sarah Johnson', amount: '$1,250', status: 'delivered', date: '2024-01-20' },
  { id: 'ORD-0002', customer: 'Emma Williams', amount: '$895', status: 'shipped', date: '2024-01-19' },
  { id: 'ORD-0003', customer: 'Olivia Brown', amount: '$2,150', status: 'pending', date: '2024-01-18' },
  { id: 'ORD-0004', customer: 'Sophia Davis', amount: '$750', status: 'delivered', date: '2024-01-17' },
  { id: 'ORD-0005', customer: 'Isabella Miller', amount: '$1,580', status: 'shipped', date: '2024-01-16' },
]

const topProducts = [
  { name: 'Silk Midi Dress', sales: 142, revenue: '$21,300', status: 'in-stock' },
  { name: 'Black Leather Bag', sales: 118, revenue: '$17,700', status: 'in-stock' },
  { name: 'Woven Pumps', sales: 94, revenue: '$14,100', status: 'low-stock' },
  { name: 'Camel Coat', sales: 87, revenue: '$20,880', status: 'in-stock' },
  { name: 'Crossbody Bag', sales: 76, revenue: '$11,400', status: 'in-stock' },
]

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2">Welcome back! Here's your business overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <p className="text-3xl font-serif font-bold text-foreground mb-2">{stat.value}</p>
                  <p className="text-sm text-accent font-medium">{stat.change} from last month</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Sales Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Sales & Orders Overview</CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>

          {/* Category Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Sales by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Revenue Trend */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={dashboardData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)' }} />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="var(--color-accent)" strokeWidth={3} dot={{ fill: 'var(--color-accent)' }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Tables Section */}
        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList>
            <TabsTrigger value="orders">Recent Orders</TabsTrigger>
            <TabsTrigger value="products">Top Products</TabsTrigger>
          </TabsList>

          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-border">
                      <tr>
                        <th className="text-left py-4 px-4 font-medium text-muted-foreground">Order ID</th>
                        <th className="text-left py-4 px-4 font-medium text-muted-foreground">Customer</th>
                        <th className="text-left py-4 px-4 font-medium text-muted-foreground">Amount</th>
                        <th className="text-left py-4 px-4 font-medium text-muted-foreground">Status</th>
                        <th className="text-left py-4 px-4 font-medium text-muted-foreground">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order.id} className="border-b border-border hover:bg-secondary/50 transition">
                          <td className="py-4 px-4 font-mono text-xs text-foreground">{order.id}</td>
                          <td className="py-4 px-4 text-foreground">{order.customer}</td>
                          <td className="py-4 px-4 font-serif font-medium text-foreground">{order.amount}</td>
                          <td className="py-4 px-4">
                            <span className={`px-3 py-1 rounded text-xs font-medium ${
                              order.status === 'delivered' ? 'bg-accent/20 text-accent' :
                              order.status === 'shipped' ? 'bg-blue-500/20 text-blue-600' :
                              'bg-yellow-500/20 text-yellow-600'
                            }`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-muted-foreground">{order.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products">
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-border">
                      <tr>
                        <th className="text-left py-4 px-4 font-medium text-muted-foreground">Product Name</th>
                        <th className="text-left py-4 px-4 font-medium text-muted-foreground">Sales</th>
                        <th className="text-left py-4 px-4 font-medium text-muted-foreground">Revenue</th>
                        <th className="text-left py-4 px-4 font-medium text-muted-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topProducts.map((product) => (
                        <tr key={product.name} className="border-b border-border hover:bg-secondary/50 transition">
                          <td className="py-4 px-4 text-foreground">{product.name}</td>
                          <td className="py-4 px-4 text-foreground font-medium">{product.sales}</td>
                          <td className="py-4 px-4 font-serif font-medium text-foreground">{product.revenue}</td>
                          <td className="py-4 px-4">
                            <span className={`px-3 py-1 rounded text-xs font-medium ${
                              product.status === 'in-stock' ? 'bg-accent/20 text-accent' :
                              'bg-yellow-500/20 text-yellow-600'
                            }`}>
                              {product.status === 'in-stock' ? 'In Stock' : 'Low Stock'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </main>
  )
}
