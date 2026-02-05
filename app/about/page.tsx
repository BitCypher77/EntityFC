import type { Metadata } from 'next'
import { AboutClient } from './about-client'

export const metadata: Metadata = {
  title: 'About Us | EntityFashionCloset',
  description: 'Learn about EntityFashionCloset, our mission, values, and commitment to luxury fashion.',
}

export default function AboutPage() {
  return <AboutClient />
}
