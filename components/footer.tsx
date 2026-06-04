"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Instagram, Facebook, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react"

const footerLinks = {
  shop: [
    { name: "Shop All", href: "/shop" },
    { name: "Blog", href: "/blog" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Sale", href: "/shop?sort=sale" },
    { name: "Wishlist", href: "/wishlist" },
    { name: "Search", href: "/search" }
  ],
  help: [
    { name: "Customer Service", href: "/contact" },
    { name: "Track Order", href: "/orders" },
    { name: "Returns & Refunds", href: "/returns" },
    { name: "Cart", href: "/cart" },
    { name: "Checkout", href: "/checkout" },
    { name: "Contact Us", href: "/contact" }
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Account", href: "/account" },
    { name: "Blog", href: "/blog" },
    { name: "Admin", href: "/admin" }
  ],
  legal: [
    { name: "Terms & Conditions", href: "/" },
    { name: "Privacy Policy", href: "/" },
    { name: "Cookie Policy", href: "/" },
    { name: "Accessibility", href: "/" }
  ]
}

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/entityfashioncloset", label: "Instagram" },
  { icon: Facebook, href: "https://facebook.com/entityfashioncloset", label: "Facebook" },
  { icon: Twitter, href: "https://twitter.com/entityfashion", label: "Twitter" },
  { icon: Youtube, href: "https://youtube.com/@entityfashioncloset", label: "Youtube" }
]

const paymentMethods = [
  "Visa", "Mastercard", "Amex", "PayPal", "Apple Pay", "Klarna"
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-[1800px] mx-auto px-4 md:px-8">
        {/* Main Footer */}
        <div className="py-16 md:py-24 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <div className="flex items-center gap-2">
                <span className="font-[family-name:var(--font-script)] text-2xl md:text-3xl text-primary-foreground font-bold whitespace-nowrap">
                  Entity<span className="text-primary-foreground/80">Fashion</span>Closet
                </span>
                <span className="text-primary-foreground text-lg">🎀</span>
              </div>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-4 max-w-sm font-medium italic">
              "Luxury is in the details. Thank you for trusting us with your style."
            </p>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6 max-w-sm">
              Discover curated designer fashion crafted with elegance and care. Every piece tells a story of sophistication and timeless beauty.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a href="#" className="flex items-center gap-3 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <MapPin size={16} />
                New York, London, Paris, Milan
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-3 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Phone size={16} />
                +1 (234) 567-890
              </a>
              <a href="mailto:hello@entityfashioncloset.com" className="flex items-center gap-3 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Mail size={16} />
                hello@entityfashioncloset.com
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 flex items-center justify-center border border-primary-foreground/20 hover:border-primary-foreground hover:bg-primary-foreground/10 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-sm tracking-wider mb-4 font-medium">SHOP</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <h3 className="text-sm tracking-wider mb-4 font-medium">HELP</h3>
            <ul className="space-y-3">
              {footerLinks.help.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm tracking-wider mb-4 font-medium">COMPANY</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-sm tracking-wider mb-4 font-medium">LEGAL</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap justify-center gap-4">
              {paymentMethods.map((method) => (
                <span 
                  key={method}
                  className="text-xs text-primary-foreground/50 px-3 py-1 border border-primary-foreground/20"
                >
                  {method}
                </span>
              ))}
            </div>
            <p className="text-xs text-primary-foreground/50">
              © 2026 EntityFashionCloset 🎀 All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
