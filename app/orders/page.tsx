'use client'

import { useEffect, useState } from 'react'
import { getOrders } from '@/lib/db/orders'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Package, ArrowRight } from 'lucide-react'

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [userId, setUserId] = useState<string>('')

  useEffect(() => {
    fetchUserAndOrders()
  }, [])

  const fetchUserAndOrders = async () => {
    try {
      const supabase = createClient()
      const { data: { user }, error: userError } = await supabase.auth.getUser()

      if (userError || !user) {
        window.location.href = '/auth/login'
        return
      }

      setUserId(user.id)
      const userOrders = await getOrders(user.id)
      setOrders(userOrders)
    } catch (error) {
      console.error('[v0] Fetch orders error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-96">
          <p>Loading orders...</p>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-serif text-4xl">My Orders</h1>
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition">
            Continue Shopping →
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-16 bg-secondary rounded-lg">
            <Package size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-lg text-muted-foreground mb-6">No orders yet</p>
            <Link href="/" className="inline-block bg-foreground text-background px-8 py-3 rounded font-medium hover:bg-foreground/90 transition">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Link
                key={order.id}
                href={`/orders/${order.id}`}
                className="flex items-center justify-between p-6 bg-secondary rounded-lg hover:bg-secondary/80 transition border border-border"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <p className="font-serif text-lg">Order {order.id.slice(0, 8).toUpperCase()}</p>
                    <span className={`px-3 py-1 rounded text-sm font-medium ${
                      order.status === 'delivered' ? 'bg-accent/20 text-accent' :
                      order.status === 'shipped' ? 'bg-blue-500/20 text-blue-600' :
                      'bg-yellow-500/20 text-yellow-600'
                    }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {new Date(order.created_at).toLocaleDateString()} · {order.order_items.length} item{order.order_items.length !== 1 ? 's' : ''}
                  </p>
                  <p className="text-sm">Total: <span className="font-serif">${order.total_amount.toFixed(2)}</span></p>
                </div>
                <ArrowRight size={20} className="text-muted-foreground" />
              </Link>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}
