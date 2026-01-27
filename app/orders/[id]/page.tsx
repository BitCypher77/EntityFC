'use client'

import { useEffect, useState } from 'react'
import { getOrderById } from '@/lib/db/orders'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CheckCircle, Package, Truck, MapPin } from 'lucide-react'
import Link from 'next/link'

interface OrderConfirmationProps {
  params: Promise<{ id: string }>
}

export default function OrderConfirmation({ params }: OrderConfirmationProps) {
  const [order, setOrder] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchOrder()
  }, [params])

  const fetchOrder = async () => {
    try {
      const { id } = await params
      const orderData = await getOrderById(id)
      setOrder(orderData)
    } catch (error) {
      console.error('[v0] Fetch order error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-96">
          <p>Loading order...</p>
        </div>
        <Footer />
      </main>
    )
  }

  if (!order) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-96">
          <p>Order not found</p>
        </div>
        <Footer />
      </main>
    )
  }

  const statusSteps = [
    { label: 'Order Placed', icon: CheckCircle, completed: true },
    { label: 'Processing', icon: Package, completed: order.status !== 'pending' },
    { label: 'Shipped', icon: Truck, completed: order.status === 'shipped' },
    { label: 'Delivered', icon: MapPin, completed: order.status === 'delivered' },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Success Message */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <CheckCircle size={64} className="text-accent" />
          </div>
          <h1 className="font-serif text-4xl mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-6">Thank you for your purchase. You will receive an email confirmation shortly.</p>
        </div>

        {/* Order Details */}
        <div className="bg-secondary p-8 rounded-lg space-y-6 mb-8">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Order Number</p>
              <p className="font-serif text-xl">{order.id.slice(0, 8).toUpperCase()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Order Date</p>
              <p className="font-serif text-xl">{new Date(order.created_at).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
              <p className="font-serif text-xl">${order.total_amount.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Status</p>
              <p className="font-medium capitalize">{order.status}</p>
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <p className="text-sm font-medium mb-4">Shipping Address</p>
            <p className="text-sm text-muted-foreground">{order.shipping_address}</p>
          </div>
        </div>

        {/* Order Status Timeline */}
        <div className="mb-12">
          <h2 className="font-serif text-2xl mb-6">Order Status</h2>
          <div className="space-y-4">
            {statusSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step.completed ? 'bg-accent text-background' : 'bg-secondary border border-border'}`}>
                    <Icon size={20} />
                  </div>
                  <div className="flex-1">
                    <p className={step.completed ? 'font-medium' : 'text-muted-foreground'}>{step.label}</p>
                    {step.completed && <p className="text-sm text-muted-foreground">Completed</p>}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Order Items */}
        <div className="mb-12">
          <h2 className="font-serif text-2xl mb-6">Order Items</h2>
          <div className="space-y-4">
            {order.order_items.map((item: any, index: number) => (
              <div key={index} className="flex justify-between items-center p-4 bg-secondary rounded">
                <div>
                  <p className="font-medium">{item.product_variants.products.name}</p>
                  <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                </div>
                <p className="font-serif">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-4">
          <Link href="/orders" className="flex-1 bg-foreground text-background py-3 rounded font-medium text-center hover:bg-foreground/90 transition">
            View All Orders
          </Link>
          <Link href="/" className="flex-1 border border-border py-3 rounded font-medium text-center hover:bg-secondary transition">
            Continue Shopping
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  )
}
