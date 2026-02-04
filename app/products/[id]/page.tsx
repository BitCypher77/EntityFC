'use client'

import { useState } from 'react'
import { Heart, ShoppingCart, Star, ChevronRight } from 'lucide-react'
import { addToCart } from '@/lib/db/cart'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Image from 'next/image'

interface ProductDetailPageProps {
  params: Promise<{ id: string }>
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const [quantity, setQuantity] = useState(1)
  const [selectedVariant, setSelectedVariant] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const handleAddToCart = async () => {
    if (!selectedVariant) {
      alert('Please select a variant')
      return
    }
    
    setIsLoading(true)
    try {
      await addToCart(selectedVariant, quantity)
      alert('Added to cart!')
    } catch (error) {
      console.log('[v0] Add to cart error:', (error as Error).message)
      alert('Please sign in to add items to cart')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-secondary rounded-lg overflow-hidden">
              <Image
                src="/images/product-1.jpg"
                alt="Product"
                width={600}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-secondary rounded-lg overflow-hidden cursor-pointer hover:opacity-80">
                  <Image
                    src={`/images/product-${i}.jpg`}
                    alt={`Product view ${i}`}
                    width={150}
                    height={150}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
                <span>Women's Fashion</span>
                <ChevronRight size={16} />
                <span>Designer Dresses</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-light mb-4">
                Embroidered Silk Midi Dress
              </h1>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={16} className="fill-accent text-accent" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(248 reviews)</span>
              </div>

              <div className="space-y-2 border-t border-b border-border py-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Price</span>
                  <span className="font-serif text-2xl">$1,250</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">In Stock</span>
                  <span className="text-green-600 font-medium">Yes (12 items)</span>
                </div>
              </div>
            </div>

            {/* Variants */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-3">Size</label>
                <div className="grid grid-cols-4 gap-2">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedVariant(size)}
                      className={`py-2 px-4 rounded border text-sm font-medium transition ${
                        selectedVariant === size
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-border hover:border-foreground'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">Color</label>
                <div className="flex gap-3">
                  {['Cream', 'Black', 'Navy', 'Burgundy'].map((color) => (
                    <button key={color} className="w-10 h-10 rounded-full border-2 border-border hover:border-foreground transition" />
                  ))}
                </div>
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-3">
              <label className="block text-sm font-medium">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-border rounded hover:bg-secondary"
                >
                  −
                </button>
                <span className="text-lg font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-border rounded hover:bg-secondary"
                >
                  +
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3 pt-4">
              <button
                onClick={handleAddToCart}
                disabled={isLoading}
                className="w-full bg-foreground text-background py-4 rounded font-medium flex items-center justify-center gap-2 hover:bg-foreground/90 transition disabled:opacity-50"
              >
                <ShoppingCart size={20} />
                {isLoading ? 'Adding...' : 'Add to Bag'}
              </button>
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="w-full border border-border py-4 rounded font-medium flex items-center justify-center gap-2 hover:bg-secondary transition"
              >
                <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
                {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Product Info */}
            <div className="space-y-4 pt-4 border-t border-border">
              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer font-medium">
                  <span>Shipping & Returns</span>
                  <ChevronRight size={20} className="group-open:rotate-90 transition" />
                </summary>
                <p className="text-sm text-muted-foreground mt-3">
                  Free international shipping on orders over $250. 30-day returns for all items in original condition.
                </p>
              </details>
              
              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer font-medium">
                  <span>Product Details</span>
                  <ChevronRight size={20} className="group-open:rotate-90 transition" />
                </summary>
                <p className="text-sm text-muted-foreground mt-3">
                  100% silk with delicate embroidered details. Lined with silk charmeuse. Made in Italy.
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
