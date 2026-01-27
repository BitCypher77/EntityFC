'use client'

import { useEffect, useState } from 'react'
import { Trash2, Plus, Minus } from 'lucide-react'
import { getCartItems, removeFromCart, updateCartQuantity } from '@/lib/db/cart'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import Image from 'next/image'

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    fetchCart()
  }, [])

  const fetchCart = async () => {
    try {
      const items = await getCartItems()
      setCartItems(items)
      calculateTotal(items)
    } catch (error) {
      console.log('[v0] Fetch cart error:', (error as Error).message)
      setCartItems([])
    } finally {
      setIsLoading(false)
    }
  }

  const calculateTotal = (items: any[]) => {
    const sum = items.reduce((acc, item) => {
      return acc + (item.product_variants.price * item.quantity)
    }, 0)
    setTotal(sum)
  }

  const handleRemove = async (cartItemId: string) => {
    try {
      await removeFromCart(cartItemId)
      const updated = cartItems.filter(item => item.id !== cartItemId)
      setCartItems(updated)
      calculateTotal(updated)
    } catch (error) {
      console.log('[v0] Remove from cart error:', (error as Error).message)
      alert('Please sign in to manage your cart')
    }
  }

  const handleQuantityChange = async (cartItemId: string, newQuantity: number) => {
    if (newQuantity < 1) return
    try {
      await updateCartQuantity(cartItemId, newQuantity)
      const updated = cartItems.map(item =>
        item.id === cartItemId ? { ...item, quantity: newQuantity } : item
      )
      setCartItems(updated)
      calculateTotal(updated)
    } catch (error) {
      console.log('[v0] Update quantity error:', (error as Error).message)
      alert('Please sign in to manage your cart')
    }
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-96">
          <p>Loading cart...</p>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="font-serif text-4xl mb-8">Shopping Bag</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground mb-6">Your bag is empty</p>
            <div className="space-y-4">
              <Link href="/shop" className="inline-block bg-foreground text-background px-8 py-3 rounded font-medium hover:bg-foreground/90 transition">
                Continue Shopping
              </Link>
              <p className="text-sm text-muted-foreground mt-4">
                <Link href="/auth/login" className="underline hover:text-foreground">Sign in</Link> to view your saved items and orders
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 bg-secondary rounded-lg">
                  <div className="w-24 h-24 bg-background rounded overflow-hidden flex-shrink-0">
                    <Image
                      src="/images/product-1.jpg"
                      alt={item.product_variants.products.name}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-medium mb-1">{item.product_variants.products.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Size: {item.product_variants.size} | Color: {item.product_variants.color}
                    </p>
                    <p className="font-serif text-lg">${item.product_variants.price}</p>
                  </div>

                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="text-muted-foreground hover:text-foreground transition"
                    >
                      <Trash2 size={20} />
                    </button>

                    <div className="flex items-center gap-2 bg-background rounded">
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-secondary transition"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-secondary transition"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-secondary p-6 rounded-lg sticky top-4 space-y-4">
                <h2 className="font-serif text-2xl">Order Summary</h2>
                
                <div className="space-y-2 border-t border-b border-border py-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span>${(total * 0.1).toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between text-lg font-serif">
                  <span>Total</span>
                  <span>${(total * 1.1).toFixed(2)}</span>
                </div>

                <Link
                  href="/checkout"
                  className="block w-full bg-foreground text-background py-3 rounded font-medium text-center hover:bg-foreground/90 transition"
                >
                  Proceed to Checkout
                </Link>

                <Link
                  href="/"
                  className="block w-full border border-border py-3 rounded font-medium text-center hover:bg-secondary transition"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}
