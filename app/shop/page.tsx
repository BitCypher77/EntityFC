'use client'

import { useState, useEffect } from 'react'
import { getProducts, getCategories } from '@/lib/db/products'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import ProductGrid from '@/components/product-grid'
import ProductFilters from '@/components/product-filters'
import { Button } from '@/components/ui/button'
import { ChevronDown } from 'lucide-react'

export default function ShopPage() {
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [sortBy, setSortBy] = useState('new')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [selectedCategory, sortBy])

  async function loadData() {
    try {
      setIsLoading(true)
      const { products: fetchedProducts } = await getProducts(100)
      const fetchedCategories = await getCategories()

      let filtered = fetchedProducts || []

      // Filter by category
      if (selectedCategory) {
        filtered = filtered.filter((p: any) => p.category_id === selectedCategory)
      }

      // Filter by price
      filtered = filtered.filter((p: any) => p.price >= priceRange[0] && p.price <= priceRange[1])

      // Sort
      if (sortBy === 'price-low') {
        filtered.sort((a: any, b: any) => a.price - b.price)
      } else if (sortBy === 'price-high') {
        filtered.sort((a: any, b: any) => b.price - a.price)
      } else if (sortBy === 'popular') {
        filtered.sort((a: any, b: any) => (b.rating || 0) - (a.rating || 0))
      }

      setProducts(filtered)
      setCategories(fetchedCategories || [])
    } catch (error) {
      console.log('[v0] Error loading shop data:', error)
      setProducts([])
      setCategories([])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-background via-background/50 to-background py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-serif font-light mb-4 text-foreground">
              <span className="font-[family-name:var(--font-script)] text-accent">Shop</span> Our Collection
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Discover our curated selection of designer fashion from the world's leading luxury boutiques.
            </p>
          </div>
        </section>

        {/* Shop Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <ProductFilters
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                priceRange={priceRange}
                onPriceChange={setPriceRange}
                onSortChange={setSortBy}
              />
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-muted-foreground">
                  Showing {products.length} products
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-sm px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="new">New Arrivals</option>
                    <option value="popular">Most Popular</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-secondary animate-pulse rounded-lg h-80" />
                  ))}
                </div>
              ) : products.length > 0 ? (
                <ProductGrid products={products} />
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">No products found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
