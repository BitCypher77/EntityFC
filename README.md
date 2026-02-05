# EntityFashionCloset - Production-Ready Website

A complete luxury e-commerce platform with integrated CMS, admin dashboard, and comprehensive management tools.

## Overview

EntityFashionCloset is a full-stack Next.js application featuring:
- Responsive luxury fashion e-commerce storefront
- Complete content management system (CMS)
- Advanced admin dashboard with customization
- Contact form management with email notifications
- Testimonials and social proof system
- Newsletter signup and management
- Product inventory management
- Order fulfillment tracking
- Analytics and business intelligence

## Features

### Customer-Facing
- Responsive homepage with luxury design
- Product catalog with filtering and search
- Shopping cart and checkout
- User account and order history
- Wishlist functionality
- Brand story and values pages
- Blog with dynamic content
- Testimonials showcase
- Contact form
- Newsletter signup

### Admin Dashboard
- **Content Management**
  - Blog posts (create, edit, publish)
  - Pages management
  - Media library with file uploads
  - Testimonials approval system

- **Customization**
  - Theme customizer (colors, fonts, layouts)
  - Homepage section toggles
  - Branding settings
  - Social media links
  - SEO controls per page/post

- **Operations**
  - Contact form submissions tracking
  - Order management and fulfillment
  - Inventory tracking
  - Seller management
  - Customer support tickets
  - Analytics dashboards

- **User Management**
  - Admin access control
  - User profiles
  - Role-based permissions

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, Framer Motion
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Forms**: React Hook Form
- **State Management**: SWR

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository
```bash
git clone https://github.com/BitCypher77/EntityFC.git
cd EntityFC
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env.local
```

4. Configure environment variables:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_KEY=your_service_key
```

5. Run development server
```bash
npm run dev
```

6. Visit http://localhost:3000

## Database Setup

### Required Tables
- `products` - Product catalog
- `product_variants` - Product variants
- `categories` - Product categories
- `cart` - Shopping cart items
- `orders` - Customer orders
- `order_items` - Order line items
- `profiles` - User profiles
- `blog_posts` - Blog articles
- `cms_pages` - Dynamic pages
- `testimonials` - Customer testimonials
- `contact_submissions` - Contact form submissions
- `site_settings` - Site configuration
- `reviews` - Product reviews

## Admin Access

### Default Admin Route
Navigate to `/admin` after signing in.

### Make User Admin
In Supabase:
1. Go to Tables → `profiles`
2. Find your user record
3. Set `role` to `'admin'`

## CMS Management

### Blog Posts
- Navigate to `/admin/cms/posts`
- Create, edit, and publish blog posts
- Set SEO metadata (title, description, slug)
- Upload featured images
- Schedule posts

### Pages
- Manage dynamic pages in `/admin/cms/pages`
- Edit homepage, privacy policy, terms, etc.
- Set custom slugs and SEO

### Media Library
- Upload images and videos in `/admin/cms/media`
- Copy media URLs for use in posts
- Organize by date

### Site Settings
- Update branding in `/admin/cms/settings`
- Change brand colors and name
- Configure social media links
- Update taglines

### Theme Customizer
- Customize colors in `/admin/cms/theme`
- Toggle homepage sections
- Change header/footer styles

## Core Pages

- `/` - Homepage
- `/about` - About page
- `/services` - Services and VIP membership
- `/shop` - Product catalog
- `/blog` - Blog listing
- `/testimonials` - Customer testimonials
- `/contact` - Contact form
- `/cart` - Shopping cart
- `/checkout` - Checkout process
- `/account` - User account
- `/orders` - Order history
- `/wishlist` - Saved items

## Admin Pages

- `/admin` - Dashboard
- `/admin/analytics` - Business analytics
- `/admin/inventory` - Stock management
- `/admin/orders-fulfillment` - Order processing
- `/admin/sellers` - Seller management
- `/admin/support` - Customer support
- `/admin/cms/posts` - Blog management
- `/admin/cms/pages` - Page management
- `/admin/cms/media` - Media library
- `/admin/cms/settings` - Site settings
- `/admin/cms/theme` - Theme customizer
- `/admin/cms/testimonials` - Testimonials approval
- `/admin/cms/contact-submissions` - Contact form tracking

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel settings
4. Deploy

### Self-Hosted

1. Build the application
```bash
npm run build
```

2. Start production server
```bash
npm start
```

## Contact Form Notifications

The contact form integrates with email notifications:
- User receives confirmation email
- Admin receives notification of new submission
- Submissions tracked in `/admin/cms/contact-submissions`

To enable real email, integrate with:
- SendGrid
- Resend
- AWS SES
- Mailgun

## Newsletter Functionality

Newsletter signup available on:
- Homepage (`NewsletterSection`)
- Any page with newsletter form

Users can:
- Subscribe from homepage
- Receive confirmation email
- Unsubscribe link in emails

## Security Best Practices

- All admin routes require authentication
- Row-level security (RLS) on database tables
- SQL injection prevention with parameterized queries
- Password hashing with bcrypt
- HTTP-only session cookies
- CORS configuration

## Performance Optimizations

- Image optimization with Next.js Image component
- Automatic code splitting
- API response caching with SWR
- Database query retry logic with exponential backoff
- Lazy loading of components
- CSS minification

## SEO Features

- Dynamic meta tags and Open Graph
- Sitemap generation
- Schema markup ready
- Mobile-responsive design
- Fast page load times
- Clean URL slugs

## Support

For issues or questions:
1. Check DEPLOYMENT_CHECKLIST.md
2. Review admin dashboard tutorials
3. Contact development team

## License

Proprietary - EntityFashionCloset
