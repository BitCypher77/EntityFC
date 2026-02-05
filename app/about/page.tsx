'use client';

'use server'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { motion } from 'framer-motion'
import Link from 'next/link'

export const metadata = {
  title: 'About EntityFashionCloset | Luxury Fashion Boutique',
  description: 'Discover the story behind EntityFashionCloset - curating luxury designer fashion with attention to detail.',
}

export default async function About() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="py-24 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
            <h1 className="text-6xl md:text-7xl font-light mb-6 text-balance">About EntityFashionCloset</h1>
            <p className="text-xl text-foreground/70 max-w-2xl">Redefining luxury fashion through curation, craftsmanship, and uncompromising attention to detail.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="text-3xl font-light mb-4 text-[#FF1493]">Our Story</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                EntityFashionCloset was founded on the belief that luxury isn't just a price tag—it's the meticulous attention to every detail that transforms clothing into art.
              </p>
              <p className="text-foreground/70 leading-relaxed">
                We curate collections from the world's finest designers, bringing together pieces that celebrate individuality, quality, and timeless elegance. Each item in our closet tells a story of craftsmanship and sophistication.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-light mb-4 text-[#FF1493]">Our Mission</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                To empower individuals to express their authentic style through carefully selected luxury pieces that inspire confidence and admiration.
              </p>
              <p className="text-foreground/70 leading-relaxed">
                We believe that luxury fashion should be accessible, attainable, and meaningful. That's why we're committed to offering exceptional customer service and expert styling guidance.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 py-12 border-y border-border">
            <div className="text-center">
              <div className="text-5xl font-light text-[#FF1493] mb-2">500+</div>
              <p className="text-foreground/70">Designer Brands</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-light text-[#FF1493] mb-2">50K+</div>
              <p className="text-foreground/70">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-light text-[#FF1493] mb-2">99%</div>
              <p className="text-foreground/70">Customer Satisfaction</p>
            </div>
          </div>

          <div className="bg-secondary p-12 rounded-lg">
            <h2 className="text-3xl font-light mb-4 text-[#FF1493]">Why Choose Us</h2>
            <ul className="space-y-3 text-foreground/70">
              <li className="flex items-start gap-3">
                <span className="text-[#FF1493] mt-1">✓</span>
                <span>Curated selection from world-renowned designers</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FF1493] mt-1">✓</span>
                <span>Authentic guaranteed - all items verified for authenticity</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FF1493] mt-1">✓</span>
                <span>Expert styling consultations available</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FF1493] mt-1">✓</span>
                <span>Fast, secure shipping worldwide</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FF1493] mt-1">✓</span>
                <span>Hassle-free returns and exchanges</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 text-center">
          <h2 className="text-4xl font-light mb-4">Ready to Elevate Your Style?</h2>
          <p className="text-foreground/70 mb-8">Explore our curated collection and discover your next luxury piece.</p>
          <Link href="/shop" className="inline-block px-8 py-3 bg-[#FF1493] text-white rounded hover:bg-[#FF1493]/90 transition">
            Shop Now
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
