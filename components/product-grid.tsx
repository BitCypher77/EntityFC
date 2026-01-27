'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag } from 'lucide-react'
import { useState } from 'react'

interface ProductGridProps {
  products: any[]
}

export default function ProductGrid({ products }: ProductGridProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="group"
          onHoverStart={() => setHoveredId(product.id)}
          onHoverEnd={() => setHoveredId(null)}
        >
          <Link href={`/products/${product.id}`}>
            <div className="relative overflow-hidden bg-secondary rounded-lg mb-4 aspect-square">
              <Image
                src={product.image_url || '/images/placeholder.jpg'}
                alt={product.name}
                fill
                className={`object-cover w-full h-full transition-transform duration-500 ${
                  hoveredId === product.id ? 'scale-110' : 'scale-100'
                }`}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />

              {/* Quick Actions */}
              <div className="absolute top-4 right-4 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                >
                  <Heart size={18} className="text-accent" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                >
                  <ShoppingBag size={18} className="text-foreground" />
                </motion.button>
              </div>
            </div>
          </Link>

          {/* Product Info */}
          <div className="space-y-2">
            <Link href={`/products/${product.id}`}>
              <h3 className="font-serif text-lg text-foreground group-hover:text-accent transition-colors">
                {product.name}
              </h3>
            </Link>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{product.brand}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-medium text-foreground">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.original_price && product.original_price > product.price && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.original_price.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
              {product.in_stock ? (
                <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                  In Stock
                </span>
              ) : (
                <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
                  Out of Stock
                </span>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
