'use client'

import React from "react"

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { submitContactForm } from '@/lib/db/contact-forms'
import { useState } from 'react'

export const metadata = {
  title: 'Contact Us | EntityFashionCloset',
  description: 'Get in touch with our team. We\'d love to hear from you.',
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      await submitContactForm(formData)
      setSubmitted(true)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setTimeout(() => setSubmitted(false), 5000)
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="py-24 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="mb-16">
            <h1 className="text-6xl md:text-7xl font-light mb-6 text-balance">Get In Touch</h1>
            <p className="text-xl text-foreground/70">Have questions? We'd love to hear from you. Send us a message anytime.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="space-y-8">
                <div>
                  <h3 className="text-[#FF1493] font-semibold mb-2">Email</h3>
                  <p className="text-foreground/70">hello@entityfashioncloset.com</p>
                </div>
                <div>
                  <h3 className="text-[#FF1493] font-semibold mb-2">Phone</h3>
                  <p className="text-foreground/70">+1 (555) 123-4567</p>
                </div>
                <div>
                  <h3 className="text-[#FF1493] font-semibold mb-2">Address</h3>
                  <p className="text-foreground/70">123 Fashion Street<br/>New York, NY 10001</p>
                </div>
                <div>
                  <h3 className="text-[#FF1493] font-semibold mb-2">Hours</h3>
                  <p className="text-foreground/70">Monday - Friday: 9AM - 6PM EST<br/>Saturday: 10AM - 4PM EST<br/>Sunday: Closed</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {submitted && (
                <div className="p-4 bg-green-100 text-green-800 rounded">
                  Thank you for your message! We'll get back to you soon.
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:border-[#FF1493]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:border-[#FF1493]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone (Optional)</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:border-[#FF1493]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:border-[#FF1493]"
                >
                  <option value="">Select a subject</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Product Question">Product Question</option>
                  <option value="Order Issue">Order Issue</option>
                  <option value="Styling Help">Styling Help</option>
                  <option value="Partnership">Partnership</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:border-[#FF1493]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-[#FF1493] text-white rounded hover:bg-[#FF1493]/90 transition disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
