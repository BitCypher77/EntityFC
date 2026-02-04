"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

const defaultCategories = [
  {
    name: "Clothing",
    count: "12,458 items",
    image: "/images/category-clothing.jpg",
    href: "/shop?category=clothing"
  },
  {
    name: "Bags",
    count: "8,234 items",
    image: "/images/category-bags.jpg",
    href: "/shop?category=bags"
  },
  {
    name: "Shoes",
    count: "15,672 items",
    image: "/images/category-shoes.jpg",
    href: "/shop?category=shoes"
  },
  {
    name: "Accessories",
    count: "6,891 items",
    image: "/images/category-accessories.jpg",
    href: "/shop?category=accessories"
  }
]

interface CategoryItem {
  id?: string
  name: string
  count?: string
  image?: string
  href?: string
}

interface CategoriesSectionProps {
  categories?: CategoryItem[]
}

export function CategoriesSection({ categories = [] }: CategoriesSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const displayCategories = categories.length > 0 ? categories : defaultCategories

  return (
    <section ref={ref} className="py-20 md:py-32 bg-background">
      <div className="max-w-[1800px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] text-muted-foreground mb-4 block">
            EXPLORE
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-light text-balance">
            Shop by Category
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {displayCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15 }}
            >
              <Link href={category.href || "/shop"} className="group block relative overflow-hidden">
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />
                  
                  {/* Hover Effect Border */}
                  <div className="absolute inset-4 border border-card opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                <div className="mt-4 text-center">
                  <h3 className="font-serif text-xl md:text-2xl mb-1 group-hover:text-accent transition-colors">
                    {category.name}
                  </h3>
                  {category.count && (
                    <p className="text-sm text-muted-foreground">
                      {category.count}
                    </p>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
