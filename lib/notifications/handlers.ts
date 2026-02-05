'use server'

import { sendContactNotification, sendAdminNotification } from '@/lib/notifications/email'
import { submitContactForm } from '@/lib/db/contact-forms'

export async function handleContactFormSubmission(formData: {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
}) {
  try {
    // Save to database
    const submission = await submitContactForm(formData)

    // Send confirmation email to user
    await sendContactNotification({
      ...formData,
      id: submission.id
    })

    // Send alert to admin
    await sendAdminNotification({
      ...formData,
      submissionId: submission.id,
      submittedAt: new Date().toISOString()
    })

    return {
      success: true,
      message: 'Your message has been sent successfully. We will get back to you soon!'
    }
  } catch (error) {
    console.error('[v0] Contact form error:', error)
    return {
      success: false,
      message: 'Failed to send message. Please try again.'
    }
  }
}

export async function handleNewsletterSignup(email: string) {
  try {
    // Save to newsletter list
    const { sendNewsletterEmail } = await import('@/lib/notifications/email')
    
    // Send confirmation
    await sendNewsletterEmail(email)

    return {
      success: true,
      message: 'Welcome! Check your email for a confirmation message.'
    }
  } catch (error) {
    console.error('[v0] Newsletter signup error:', error)
    return {
      success: false,
      message: 'Failed to sign up. Please try again.'
    }
  }
}
