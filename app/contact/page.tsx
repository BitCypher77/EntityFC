import type { Metadata } from 'next'
import { ContactClient } from './contact-client'

export const metadata: Metadata = {
  title: 'Contact Us | EntityFashionCloset',
  description: 'Get in touch with our team. We\'d love to hear from you.',
}

export default function ContactPage() {
  return <ContactClient />
}
