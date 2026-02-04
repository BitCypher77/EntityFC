"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function BrandStatement() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-background to-secondary">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Brand Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <Image
                src="/images/brand-logo-4k.jpg"
                alt="EntityFashionCloset Brand"
                width={600}
                height={800}
                className="w-full h-auto drop-shadow-2xl"
                priority
              />
            </div>
          </motion.div>

          {/* Brand Message */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="font-serif text-5xl md:text-6xl font-light text-balance mb-4">
                EntityFashionCloset
              </h2>
              <p className="text-lg text-foreground/60">Our Philosophy</p>
            </div>
            
            <div className="space-y-6">
              <p className="font-[family-name:var(--font-script)] text-4xl md:text-5xl text-[#FF1493] leading-tight">
                "Luxury is in the details"
              </p>
              
              <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
                At EntityFashionCloset, we believe that true luxury isn't just about the brand name—it's about the meticulous attention to every stitch, every curve, every moment of craftsmanship that goes into creating something extraordinary.
              </p>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="pt-6 border-t border-[#FF1493]/20"
              >
                <p className="text-xl md:text-2xl font-serif text-[#FF1493] font-light">
                  Thank you for trusting us with your style. 🎀
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
