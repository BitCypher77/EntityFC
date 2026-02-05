'use client'

import { useEffect, useState } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { getTestimonials } from '@/lib/db/testimonials'

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const data = await getTestimonials(12)
        setTestimonials(data)
      } catch (error) {
        console.error('Failed to fetch testimonials:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchTestimonials()
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="py-24 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-light mb-4 text-balance">Customer Testimonials</h1>
            <p className="text-lg text-foreground/70">Hear from our satisfied customers about their experience with EntityFashionCloset</p>
          </div>

          {loading ? (
            <div className="text-center py-12 text-foreground/60">Loading testimonials...</div>
          ) : testimonials.length === 0 ? (
            <div className="text-center py-12 text-foreground/60">No testimonials yet. Check back soon!</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial: any) => (
                <div key={testimonial.id} className="bg-secondary p-8 rounded-lg border border-border">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating || 5)].map((_, i) => (
                      <span key={i} className="text-[#FF1493] text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-foreground/70 mb-6 italic">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-foreground/60">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
