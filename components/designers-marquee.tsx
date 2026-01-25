"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Link from "next/link"

const designers = [
  "GUCCI",
  "PRADA",
  "BALENCIAGA",
  "VALENTINO",
  "BOTTEGA VENETA",
  "SAINT LAURENT",
  "LOEWE",
  "CHLOÉ",
  "GIVENCHY",
  "BURBERRY",
  "VERSACE",
  "FENDI"
]

export function DesignersMarquee() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section ref={ref} className="py-16 md:py-24 bg-primary overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-10"
      >
        <span className="text-primary-foreground/60 text-xs tracking-[0.3em]">
          OVER 700 DESIGNERS
        </span>
      </motion.div>

      {/* Marquee Container */}
      <div className="relative">
        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-primary to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-primary to-transparent z-10" />

        {/* First Row - Left to Right */}
        <div className="flex overflow-hidden mb-6">
          <motion.div
            animate={{ x: [0, "-50%"] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear"
            }}
            className="flex shrink-0 gap-12"
          >
            {[...designers, ...designers].map((designer, index) => (
              <Link
                key={`${designer}-${index}`}
                href={`#${designer.toLowerCase().replace(/\s/g, "-")}`}
                className="font-serif text-3xl md:text-5xl lg:text-6xl text-primary-foreground/20 hover:text-primary-foreground transition-colors duration-300 whitespace-nowrap"
              >
                {designer}
              </Link>
            ))}
          </motion.div>
        </div>

        {/* Second Row - Right to Left */}
        <div className="flex overflow-hidden">
          <motion.div
            animate={{ x: ["-50%", 0] }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear"
            }}
            className="flex shrink-0 gap-12"
          >
            {[...designers.reverse(), ...designers].map((designer, index) => (
              <Link
                key={`${designer}-reverse-${index}`}
                href={`#${designer.toLowerCase().replace(/\s/g, "-")}`}
                className="font-serif text-3xl md:text-5xl lg:text-6xl text-primary-foreground/20 hover:text-primary-foreground transition-colors duration-300 whitespace-nowrap"
              >
                {designer}
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
