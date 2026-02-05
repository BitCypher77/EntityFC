import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export const metadata = {
  title: 'Our Services | EntityFashionCloset',
  description: 'Discover our premium services: styling consultations, personal shopping, authentication, and more.',
}

export default async function Services() {
  const services = [
    {
      title: 'Personal Styling',
      description: 'Work with our expert stylists to curate a wardrobe that perfectly matches your aesthetic and lifestyle.',
      icon: '👗'
    },
    {
      title: 'Authentication Service',
      description: 'Get peace of mind with our professional authentication service for designer items.',
      icon: '✓'
    },
    {
      title: 'Personal Shopping',
      description: 'Let our team find the perfect pieces for you based on your preferences and needs.',
      icon: '🛍️'
    },
    {
      title: 'Wardrobe Consultation',
      description: 'Receive expert advice on building a cohesive, investment-worthy luxury wardrobe.',
      icon: '💎'
    },
    {
      title: 'Priority Access',
      description: 'Get early access to new collections and exclusive pieces available only to VIP members.',
      icon: '⭐'
    },
    {
      title: 'Concierge Service',
      description: 'Premium members enjoy dedicated concierge support for all their fashion needs.',
      icon: '🎀'
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="py-24 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="mb-16">
            <h1 className="text-6xl md:text-7xl font-light mb-6 text-balance">Our Services</h1>
            <p className="text-xl text-foreground/70 max-w-2xl">Premium fashion services designed to elevate your luxury shopping experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {services.map((service, idx) => (
              <div key={idx} className="p-8 bg-secondary rounded-lg border border-border hover:border-[#FF1493]/50 transition">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-light mb-3 text-[#FF1493]">{service.title}</h3>
                <p className="text-foreground/70">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-[#FF1493]/10 to-transparent p-12 rounded-lg mb-20">
            <h2 className="text-3xl font-light mb-6 text-[#FF1493]">VIP Membership Program</h2>
            <p className="text-foreground/70 mb-6">Join our exclusive VIP program and unlock premium benefits, priority access, and personalized concierge service.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="font-semibold mb-2">Silver Tier</h3>
                <ul className="space-y-1 text-sm text-foreground/70">
                  <li>✓ 10% discount on all purchases</li>
                  <li>✓ Free standard shipping</li>
                  <li>✓ Early access to sales</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Gold Tier</h3>
                <ul className="space-y-1 text-sm text-foreground/70">
                  <li>✓ 15% discount on all purchases</li>
                  <li>✓ Free priority shipping</li>
                  <li>✓ Personal stylist access</li>
                  <li>✓ Exclusive member events</li>
                </ul>
              </div>
            </div>
            <Link href="/membership" className="inline-block px-8 py-3 bg-[#FF1493] text-white rounded hover:bg-[#FF1493]/90 transition">
              Join VIP Program
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
