import { getProducts, getCategories } from '@/lib/db/products'
import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { CategoriesSection } from '@/components/categories-section'
import { FeaturedProducts } from '@/components/featured-products'
import { EditorialSection } from '@/components/editorial-section'
import { DesignersMarquee } from '@/components/designers-marquee'
import { ProductShowcase3D } from '@/components/product-showcase-3d'
import { NewsletterSection } from '@/components/newsletter-section'
import { Footer } from '@/components/footer'

export default async function Home() {
  const { products } = await getProducts(12)
  const categories = await getCategories()

  return (
    <main className="min-h-screen overflow-x-hidden bg-background">
      <Header />
      <HeroSection />
      <CategoriesSection categories={categories} />
      <FeaturedProducts products={products} />
      <EditorialSection />
      <DesignersMarquee />
      <ProductShowcase3D />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
