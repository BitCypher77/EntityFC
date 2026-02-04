"use client"

import { motion } from "framer-motion"

export function BrandStatement() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-background to-secondary">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-6"
        >
          <h2 className="font-serif text-5xl md:text-7xl font-light text-balance">
            Our Philosophy
          </h2>
          
          <p className="font-[family-name:var(--font-script)] text-3xl md:text-5xl text-[#FF1493] mb-8">
            "Luxury is in the details"
          </p>
          
          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            At Curling, we believe that true luxury isn't just about the brand name—it's about the meticulous attention to every stitch, every curve, every moment of craftsmanship that goes into creating something extraordinary.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="pt-8 border-t border-[#FF1493]/20"
          >
            <p className="text-xl md:text-2xl font-serif text-[#FF1493] font-light">
              Thank you for trusting us with your style. 🎀
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
