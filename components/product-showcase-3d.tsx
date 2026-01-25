"use client"

import React from "react"

import { useRef, useState } from "react"
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion"
import Image from "next/image"
import { ArrowRight, RotateCw } from "lucide-react"

const showcaseProduct = {
  name: "The Cassette Bag",
  designer: "BOTTEGA VENETA",
  description: "Crafted from the house's signature Intrecciato leather, this iconic piece features a distinctive padded weave that has become synonymous with modern luxury.",
  price: 3200,
  colors: ["Black", "Chalk", "Parakeet"],
  images: [
    "/images/showcase-1.jpg",
    "/images/showcase-2.jpg",
    "/images/showcase-3.jpg",
    "/images/showcase-4.jpg"
  ]
}

export function ProductShowcase3D() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeImage, setActiveImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)

  // 3D Rotation Effect
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 20 })
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const rotateImage = () => {
    setActiveImage((prev) => (prev + 1) % showcaseProduct.images.length)
  }

  return (
    <section ref={ref} className="py-20 md:py-32 bg-secondary overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* 3D Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
            style={{ perspective: 1000 }}
          >
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d"
              }}
              className="relative aspect-square bg-muted cursor-grab active:cursor-grabbing"
            >
              {showcaseProduct.images.map((image, index) => (
                <motion.div
                  key={image}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: activeImage === index ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${showcaseProduct.name} view ${index + 1}`}
                    fill
                    className="object-contain p-8 md:p-16"
                  />
                </motion.div>
              ))}

              {/* Floating Elements */}
              <motion.div
                style={{ translateZ: 50 }}
                className="absolute -top-4 -right-4 md:-top-8 md:-right-8 w-24 h-24 md:w-32 md:h-32 bg-accent flex items-center justify-center text-accent-foreground"
              >
                <div className="text-center">
                  <span className="text-xs tracking-wider">FROM</span>
                  <p className="font-serif text-xl md:text-2xl">${showcaseProduct.price}</p>
                </div>
              </motion.div>

              <motion.div
                style={{ translateZ: 30 }}
                className="absolute -bottom-4 -left-4 md:-bottom-8 md:-left-8 bg-card p-4 shadow-lg"
              >
                <span className="text-xs text-muted-foreground tracking-wider">
                  {showcaseProduct.designer}
                </span>
              </motion.div>
            </motion.div>

            {/* Rotate Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={rotateImage}
              className="absolute bottom-4 right-4 w-12 h-12 bg-card shadow-lg flex items-center justify-center hover:bg-muted transition-colors"
            >
              <RotateCw size={20} />
            </motion.button>

            {/* Image Indicators */}
            <div className="absolute bottom-4 left-4 flex gap-2">
              {showcaseProduct.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`w-2 h-2 transition-colors ${
                    activeImage === index ? "bg-foreground" : "bg-foreground/30"
                  }`}
                  aria-label={`View image ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-xs tracking-[0.3em] text-muted-foreground mb-4 block">
              FEATURED PIECE
            </span>
            <h2 className="font-serif text-4xl md:text-6xl font-light mb-2">
              {showcaseProduct.name}
            </h2>
            <p className="text-muted-foreground tracking-wider mb-6">
              {showcaseProduct.designer}
            </p>
            
            <p className="text-foreground/80 leading-relaxed mb-8 max-w-lg">
              {showcaseProduct.description}
            </p>

            {/* Color Selection */}
            <div className="mb-8">
              <span className="text-sm text-muted-foreground mb-3 block">
                Color: {showcaseProduct.colors[selectedColor]}
              </span>
              <div className="flex gap-3">
                {showcaseProduct.colors.map((color, index) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(index)}
                    className={`w-10 h-10 border-2 transition-colors ${
                      selectedColor === index 
                        ? "border-foreground" 
                        : "border-transparent hover:border-muted-foreground"
                    }`}
                    style={{
                      backgroundColor: 
                        color === "Black" ? "#1a1a1a" :
                        color === "Chalk" ? "#f5f2ed" :
                        "#4ade80"
                    }}
                    aria-label={`Select ${color}`}
                  />
                ))}
              </div>
            </div>

            {/* Price & CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center justify-center gap-3 bg-foreground text-background px-8 py-4 text-sm tracking-wider hover:bg-accent transition-colors"
              >
                Add to Bag
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-3 border border-foreground px-8 py-4 text-sm tracking-wider hover:bg-foreground hover:text-background transition-colors bg-transparent"
              >
                View Details
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
