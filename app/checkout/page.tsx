'use client'

import React from "react"

import { useState } from 'react'
import { ChevronRight, Lock } from 'lucide-react'
import { createOrder } from '@/lib/db/orders'
import { getCartItems, clearCart } from '@/lib/db/cart'
import { initiateM2PESAPayment } from '@/lib/db/payments'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export default function CheckoutPage() {
  const [step, setStep] = useState<'shipping' | 'payment'>('shipping')
  const [isLoading, setIsLoading] = useState(false)
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: 'Kenya',
    zipCode: '',
  })

  const [paymentData, setPaymentData] = useState({
    mpesaPhone: '',
  })

  const handleShippingSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.firstName || !formData.address || !formData.phone) {
      alert('Please fill all required fields')
      return
    }
    setStep('payment')
  }

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!paymentData.mpesaPhone) {
      alert('Please enter M-PESA phone number')
      return
    }

    setIsLoading(true)
    try {
      const cartItems = await getCartItems()
      const shippingAddress = `${formData.address}, ${formData.city}, ${formData.country} ${formData.zipCode}`
      
      const order = await createOrder(cartItems, shippingAddress, 'KES')
      
      // Initiate M-PESA payment
      const total = cartItems.reduce((sum, item) => sum + (item.product_variants.price * item.quantity), 0)
      await initiateM2PESAPayment(order.id, paymentData.mpesaPhone, total)
      
      await clearCart()
      
      alert('Payment initiated! Check your phone for M-PESA prompt.')
      // Redirect to order confirmation
      window.location.href = `/orders/${order.id}`
    } catch (error) {
      console.error('[v0] Checkout error:', error)
      alert('Checkout failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Progress */}
        <div className="mb-12">
          <div className="flex items-center gap-4">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full font-medium ${step === 'shipping' || step === 'payment' ? 'bg-foreground text-background' : 'bg-secondary'}`}>
              1
            </div>
            <span className={step === 'shipping' || step === 'payment' ? 'font-medium' : 'text-muted-foreground'}>
              Shipping
            </span>
            
            <ChevronRight size={20} className="text-muted-foreground" />
            
            <div className={`flex items-center justify-center w-10 h-10 rounded-full font-medium ${step === 'payment' ? 'bg-foreground text-background' : 'bg-secondary'}`}>
              2
            </div>
            <span className={step === 'payment' ? 'font-medium' : 'text-muted-foreground'}>
              Payment
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 'shipping' && (
              <form onSubmit={handleShippingSubmit} className="space-y-6 bg-secondary p-6 rounded-lg">
                <h2 className="font-serif text-2xl">Shipping Address</h2>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
                    placeholder="+254..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Address *</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">City *</label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Zip Code</label>
                    <input
                      type="text"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-foreground text-background py-3 rounded font-medium hover:bg-foreground/90 transition"
                >
                  Continue to Payment
                </button>
              </form>
            )}

            {step === 'payment' && (
              <form onSubmit={handlePaymentSubmit} className="space-y-6 bg-secondary p-6 rounded-lg">
                <div>
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="text-sm text-muted-foreground hover:text-foreground mb-4"
                  >
                    ← Back to Shipping
                  </button>
                  <h2 className="font-serif text-2xl">Payment Method</h2>
                </div>

                <div className="bg-background border-2 border-foreground rounded-lg p-4">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="payment" defaultChecked className="w-4 h-4" />
                    <div>
                      <p className="font-medium">M-PESA</p>
                      <p className="text-sm text-muted-foreground">Pay securely with M-PESA</p>
                    </div>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">M-PESA Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={paymentData.mpesaPhone}
                    onChange={(e) => setPaymentData({ ...paymentData, mpesaPhone: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
                    placeholder="+254..."
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    You will receive an M-PESA prompt on this number
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Lock size={16} />
                  <span>Your payment is secure and encrypted</span>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-foreground text-background py-3 rounded font-medium hover:bg-foreground/90 transition disabled:opacity-50"
                >
                  {isLoading ? 'Processing...' : 'Complete Purchase'}
                </button>
              </form>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-secondary p-6 rounded-lg sticky top-4 space-y-4">
              <h3 className="font-serif text-xl">Order Summary</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between pb-3 border-b border-border">
                  <span className="text-muted-foreground">Items</span>
                  <span className="font-medium">3</span>
                </div>
                <div className="flex justify-between pb-3 border-b border-border">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>$3,750.00</span>
                </div>
                <div className="flex justify-between pb-3 border-b border-border">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between pb-3 border-b border-border">
                  <span className="text-muted-foreground">Tax</span>
                  <span>$375.00</span>
                </div>
              </div>

              <div className="flex justify-between font-serif text-lg pt-3">
                <span>Total</span>
                <span>$4,125.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
