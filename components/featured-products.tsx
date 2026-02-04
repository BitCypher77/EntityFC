"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { ProductCard } from "./product-card"

interface Product {
  id: string
  name: string
  designer?: string
  price: number
  originalPrice?: number
  image: string
  hoverImage?: string
  isNew?: boolean
  isSale?: boolean
}

interface FeaturedProductsProps {
  products?: Product[]
}

export function FeaturedProducts({ products = [] }: FeaturedProductsProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  // Default products if none provided
  const displayProducts = products.length > 0 ? products : [
    {
      id: "1",
      name: "Embroidered Silk Midi Dress",
      designer: "VALENTINO",
      price: 2890,
      image: "/images/product-1.jpg",
      hoverImage: "/images/product-1-hover.jpg",
      isNew: true
    },
    {
      id: "2",
      name: "Le Cagole Small Shoulder Bag",
      designer: "BALENCIAGA",
      price: 1650,
      originalPrice: 2200,
      image: "/images/product-2.jpg",
      hoverImage: "/images/product-2-hover.jpg",
      isSale: true
    },
    {
      id: "3",
      name: "Intrecciato Leather Pumps",
      designer: "BOTTEGA VENETA",
      price: 1100,
      image: "/images/product-3.jpg",
      hoverImage: "/images/product-3-hover.jpg"
    },
    {
      id: "4",
      name: "Cashmere Oversized Coat",
      designer: "MAX MARA",
      price: 3450,
      image: "/images/product-4.jpg",
      hoverImage: "/images/product-4-hover.jpg",
      isNew: true
    },
    {
      id: "5",
      name: "GG Marmont Quilted Bag",
      designer: "GUCCI",
      price: 1890,
      originalPrice: 2350,
      image: "/images/product-5.jpg",
      hoverImage: "/images/product-5-hover.jpg",
      isSale: true
    },
    {
      id: "6",
      name: "Re-Nylon Triangle Pouch",
      designer: "PRADA",
      price: 875,
      image: "/images/product-6.jpg",
      hoverImage: "/images/product-6-hover.jpg"
    },
    {
      id: "7",
      name: "Slingback Kitten Heels",
      designer: "MIU MIU",
      price: 990,
      image: "/images/product-7.jpg",
      hoverImage: "/images/product-7-hover.jpg",
      isNew: true
    },
    {
      id: "8",
      name: "Wool Tailored Blazer",
      designer: "SAINT LAURENT",
      price: 2100,
      originalPrice: 2800,
      image: "/images/product-8.jpg",
      hoverImage: "/images/product-8-hover.jpg",
      isSale: true
    }
  ]

  return (
    <section ref={ref} className="py-20 md:py-32 bg-secondary">
      <div className="max-w-[1800px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 md:mb-16"
        >
          <div>
            <span className="text-xs tracking-[0.3em] text-muted-foreground mb-4 block">
              CURATED FOR YOU
            </span>
            <h2 className="font-serif text-4xl md:text-6xl font-light text-balance">
              New Arrivals
            </h2>
          </div>
          <Link 
            href="/shop"
            className="group flex items-center gap-2 mt-6 md:mt-0 text-sm tracking-wider hover:text-accent transition-colors"
          >
            View All
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {displayProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
