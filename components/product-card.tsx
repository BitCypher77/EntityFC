"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Heart, ShoppingBag, Eye } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface ProductCardProps {
  product: {
    id: string
    name: string
    designer: string
    price: number
    originalPrice?: number
    image: string
    hoverImage?: string
    isNew?: boolean
    isSale?: boolean
  }
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
          {/* Main Image */}
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className={`object-cover transition-all duration-700 ${
              isHovered && product.hoverImage ? "opacity-0" : "opacity-100"
            }`}
          />
          
          {/* Hover Image */}
          {product.hoverImage && (
            <Image
              src={product.hoverImage || "/placeholder.svg"}
              alt={`${product.name} alternate view`}
              fill
              className={`object-cover transition-all duration-700 absolute inset-0 ${
                isHovered ? "opacity-100 scale-105" : "opacity-0 scale-100"
              }`}
            />
          )}

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.isNew && (
              <span className="bg-foreground text-background px-3 py-1 text-xs tracking-wider">
                NEW
              </span>
            )}
            {product.isSale && (
              <span className="bg-accent text-accent-foreground px-3 py-1 text-xs tracking-wider">
                -{discount}%
              </span>
            )}
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-4 left-4 right-4 flex gap-2"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 flex items-center justify-center gap-2 bg-card text-card-foreground py-3 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
              onClick={(e) => {
                e.preventDefault()
              }}
            >
              <ShoppingBag size={16} />
              Add to Bag
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 flex items-center justify-center bg-card text-card-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              onClick={(e) => {
                e.preventDefault()
              }}
            >
              <Eye size={16} />
            </motion.button>
          </motion.div>

          {/* Wishlist Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault()
              setIsLiked(!isLiked)
            }}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-card/80 backdrop-blur-sm transition-colors hover:bg-card"
          >
            <Heart
              size={18}
              className={`transition-colors ${
                isLiked ? "fill-accent text-accent" : "text-foreground"
              }`}
            />
          </motion.button>
        </div>

        {/* Product Info */}
        <div className="mt-4">
          <p className="text-xs text-muted-foreground tracking-wider mb-1">
            {product.designer}
          </p>
          <h3 className="text-sm font-medium mb-2 line-clamp-2 group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium ${product.isSale ? "text-accent" : "text-foreground"}`}>
              ${product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
