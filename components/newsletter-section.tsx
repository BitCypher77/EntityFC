"use client"

import React from "react"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowRight, Check } from "lucide-react"

export function NewsletterSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
    }
  }

  return (
    <section ref={ref} className="py-20 md:py-32 bg-muted relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-accent/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 blur-3xl" />

      <div className="max-w-[1800px] mx-auto px-4 md:px-8 relative">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs tracking-[0.3em] text-muted-foreground mb-4 block">
              STAY CONNECTED
            </span>
            <h2 className="font-serif text-4xl md:text-6xl font-light mb-6 text-balance">
              Never Miss a Thing
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
              Sign up for promotions, tailored new arrivals, stock updates and more – straight to your inbox.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto"
          >
            {!isSubmitted ? (
              <>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-6 py-4 bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-shadow"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="group flex items-center justify-center gap-2 bg-foreground text-background px-8 py-4 text-sm tracking-wider hover:bg-accent transition-colors"
                >
                  Subscribe
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </motion.button>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-3 bg-card px-8 py-4 w-full"
              >
                <div className="w-8 h-8 bg-accent/20 flex items-center justify-center">
                  <Check className="text-accent" size={18} />
                </div>
                <span className="text-foreground">Thank you for subscribing!</span>
              </motion.div>
            )}
          </motion.form>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xs text-muted-foreground mt-6"
          >
            By subscribing, you agree to our Privacy Policy and consent to receive marketing communications.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
