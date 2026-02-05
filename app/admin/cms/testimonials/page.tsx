'use client'

import { useState } from 'react'
import { AdminSidebar } from '@/components/admin/admin-sidebar'

export default function TestimonialsAdmin() {
  const [testimonials, setTestimonials] = useState([
    {
      id: '1',
      name: 'Sarah Johnson',
      role: 'Fashion Influencer',
      content: 'EntityFashionCloset has the most curated selection of designer pieces. Their attention to detail is unmatched.',
      rating: 5,
      status: 'published',
      date: '2026-02-01'
    },
    {
      id: '2',
      name: 'Michelle Chen',
      role: 'CEO',
      content: 'The personal styling service completely transformed my wardrobe. Highly recommend!',
      rating: 5,
      status: 'published',
      date: '2026-01-28'
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      role: 'Fashion Blogger',
      content: 'Finally found a luxury boutique that understands quality and authenticity.',
      rating: 5,
      status: 'pending',
      date: '2026-02-03'
    }
  ])

  const approveTestimonial = (id: string) => {
    setTestimonials(testimonials.map(t => t.id === id ? {...t, status: 'published'} : t))
  }

  const deleteTestimonial = (id: string) => {
    setTestimonials(testimonials.filter(t => t.id !== id))
  }

  return (
    <div className="bg-slate-950 min-h-screen flex">
      <AdminSidebar />
      <div className="flex-1 lg:ml-64 p-8">
        <h1 className="text-3xl font-bold text-white mb-8">Testimonials</h1>

        <div className="space-y-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-slate-900 p-6 rounded-lg border border-slate-700">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">{testimonial.name}</h3>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                  <div className="flex items-center mt-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400">★</span>
                    ))}
                  </div>
                </div>
                <span className={`px-3 py-1 rounded text-xs font-semibold ${testimonial.status === 'published' ? 'bg-green-900 text-green-200' : 'bg-yellow-900 text-yellow-200'}`}>
                  {testimonial.status}
                </span>
              </div>
              <p className="text-gray-300 mb-4">"{testimonial.content}"</p>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">{testimonial.date}</span>
                <div className="space-x-2">
                  {testimonial.status === 'pending' && (
                    <button onClick={() => approveTestimonial(testimonial.id)} className="text-green-400 hover:text-green-300">
                      Approve
                    </button>
                  )}
                  <button onClick={() => deleteTestimonial(testimonial.id)} className="text-red-400 hover:text-red-300">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
