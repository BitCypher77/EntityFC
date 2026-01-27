'use client'

import { useEffect, useState } from 'react'
import { getWishlistItems, removeFromWishlist } from '@/lib/db/wishlist'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import Image from 'next/image'
import { Trash2, Heart } from 'lucide-react'
import { motion } from 'framer-motion'

export default function WishlistPage() {
  const [items, setItems] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadWishlist()
  }, [])

  const loadWishlist = async () => {
    try {
      const wishlistItems = await getWishlistItems()
      setItems(wishlistItems)
    } catch (error) {
      console.error('Error loading wishlist:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRemove = async (wishlistId: string) => {
    try {
      await removeFromWishlist(wishlistId)
      setItems(items.filter(item => item.id !== wishlistId))
    } catch (error) {
      console.error('Error removing from wishlist:', error)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-2 mb-8">
            <Heart className="w-8 h-8 text-accent" />
            <h1 className="font-serif text-4xl text-foreground">My Wishlist</h1>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-secondary animate-pulse rounded-lg h-80" />
              ))}
            </div>
          ) : items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="group"
                >
                  <Link href={`/products/${item.product_id}`}>
                    <div className="relative overflow-hidden bg-secondary rounded-lg mb-4 aspect-square">
                      <Image
                        src={item.products.image_url || '/images/placeholder.jpg'}
                        alt={item.products.name}
                        fill
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                      />
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.preventDefault()
                          handleRemove(item.id)
                        }}
                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <Trash2 size={18} className="text-red-600" />
                      </motion.button>
                    </div>
                  </Link>

                  <Link href={`/products/${item.product_id}`}>
                    <h3 className="font-serif text-lg text-foreground group-hover:text-accent transition-colors mb-2">
                      {item.products.name}
                    </h3>
                  </Link>

                  <div className="flex items-end justify-between">
                    <span className="text-lg font-medium text-foreground">
                      ${item.products.price.toFixed(2)}
                    </span>
                    <button className="text-sm px-3 py-2 bg-accent text-accent-foreground rounded hover:bg-accent/90 transition">
                      Add to Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground text-lg mb-6">Your wishlist is empty</p>
              <Link href="/shop" className="inline-block bg-foreground text-background px-8 py-3 rounded-lg font-medium hover:bg-foreground/90 transition">
                Start Shopping
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
