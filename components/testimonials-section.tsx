'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { getTestimonials } from '@/lib/db/testimonials'

export function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await getTestimonials(6)
        setTestimonials(data)
      } catch {
        setTestimonials([])
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  if (loading || testimonials.length === 0) return null

  return (
    <section className="py-24 md:py-32 bg-secondary">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light mb-4">What Our Customers Say</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">Join thousands of satisfied customers who trust EntityFashionCloset for their luxury fashion needs.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial: any, idx: number) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-background p-8 rounded-lg border border-border"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating || 5)].map((_, i) => (
                  <span key={i} className="text-[#FF1493]">★</span>
                ))}
              </div>
              <p className="text-foreground/70 mb-6 italic">"{testimonial.content}"</p>
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-foreground/60">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
