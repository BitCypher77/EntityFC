"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { ArrowRight, Play } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const editorials = [
  {
    title: "The Art of Minimalism",
    subtitle: "Spring Collection",
    description: "Explore the beauty of understated elegance with our curated selection of timeless pieces.",
    image: "/images/editorial-1.jpg",
    video: false
  },
  {
    title: "Power Dressing",
    subtitle: "Tailoring Essentials",
    description: "Redefine your wardrobe with structured silhouettes and bold statements.",
    image: "/images/editorial-2.jpg",
    video: true
  }
]

export function EditorialSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50])

  return (
    <section ref={containerRef} className="py-20 md:py-32 bg-background overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-xs tracking-[0.3em] text-muted-foreground mb-4 block">
            THE EDIT
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-light text-balance">
            Stories & Inspiration
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {editorials.map((editorial, index) => (
            <motion.div
              key={editorial.title}
              style={{ y: index === 0 ? y1 : y2 }}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Link href="#editorial" className="group block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={editorial.image || "/placeholder.svg"}
                    alt={editorial.title}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
                  
                  {editorial.video && (
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 flex items-center justify-center bg-card/90 backdrop-blur-sm"
                    >
                      <Play size={32} className="text-foreground ml-1" />
                    </motion.div>
                  )}
                  
                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                    <span className="text-card/70 text-xs tracking-[0.2em] mb-2 block">
                      {editorial.subtitle}
                    </span>
                    <h3 className="font-serif text-2xl md:text-4xl text-card mb-3 text-balance">
                      {editorial.title}
                    </h3>
                    <p className="text-card/80 text-sm mb-4 max-w-md line-clamp-2">
                      {editorial.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-card text-sm tracking-wider group-hover:gap-3 transition-all">
                      Discover More
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
