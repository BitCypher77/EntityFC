"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

const heroSlides = [
  {
    title: "Winter Collection",
    subtitle: "2026",
    description: "Discover the new season's most coveted pieces",
    image: "/images/hero-1.jpg",
    cta: "Shop Now"
  },
  {
    title: "Designer Sale",
    subtitle: "Up to 70% Off",
    description: "The luxury edit you've been waiting for",
    image: "/images/hero-2.jpg",
    cta: "Explore Sale"
  },
  {
    title: "New Arrivals",
    subtitle: "Spring Preview",
    description: "Be the first to discover what's next",
    image: "/images/hero-3.jpg",
    cta: "View Collection"
  }
]

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden">
      {/* Background Images */}
      {heroSlides.map((slide, index) => (
        <motion.div
          key={slide.title}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: activeSlide === index ? 1 : 0,
            scale: activeSlide === index ? 1 : 1.1
          }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <motion.div style={{ scale }} className="relative w-full h-full">
            <Image
              src={slide.image || "/placeholder.svg"}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/40 via-foreground/20 to-transparent" />
          </motion.div>
        </motion.div>
      ))}

      {/* Content */}
      <motion.div 
        style={{ y, opacity }}
        className="relative h-full flex items-center"
      >
        <div className="max-w-[1800px] mx-auto px-4 md:px-8 w-full">
          <div className="max-w-2xl">
            {heroSlides.map((slide, index) => (
              <motion.div
                key={slide.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ 
                  opacity: activeSlide === index ? 1 : 0,
                  y: activeSlide === index ? 0 : 30
                }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`${activeSlide === index ? "block" : "hidden"}`}
              >
                <motion.span 
                  className="inline-block text-card-foreground/90 text-sm tracking-[0.3em] mb-4 bg-card/80 backdrop-blur-sm px-4 py-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {slide.subtitle}
                </motion.span>
                <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-card font-light mb-6 text-balance">
                  {slide.title}
                </h2>
                <p className="text-card/80 text-lg md:text-xl mb-8 max-w-md">
                  {slide.description}
                </p>
                <motion.button
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center gap-3 bg-card text-card-foreground px-8 py-4 text-sm tracking-wider hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
                >
                  {slide.cta}
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveSlide(index)}
            className="group relative p-2"
            aria-label={`Go to slide ${index + 1}`}
          >
            <span className={`block w-12 h-0.5 transition-all duration-500 ${
              activeSlide === index ? "bg-card" : "bg-card/40"
            }`} />
            {activeSlide === index && (
              <motion.span
                layoutId="activeSlide"
                className="absolute inset-0 border border-card/40"
                initial={false}
                transition={{ duration: 0.3 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 right-8 hidden md:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-card"
        >
          <span className="text-xs tracking-widest rotate-90 origin-center translate-y-8">SCROLL</span>
          <div className="w-px h-16 bg-gradient-to-b from-card to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  )
}
