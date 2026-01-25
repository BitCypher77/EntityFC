import React from "react"
import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, Great_Vibes } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"]
});
const _inter = Inter({ subsets: ["latin"] });
const _greatVibes = Great_Vibes({ 
  subsets: ["latin"],
  weight: ["400"]
});

export const metadata: Metadata = {
  title: 'EntityFashionCloset 🎀 | The Global Destination For Modern Luxury',
  description: 'Discover designer fashion from over 700 boutiques. Shop the latest womenswear, shoes, bags and accessories at EntityFashionCloset.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
