'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { searchProducts } from '@/lib/db/products'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import ProductGrid from '@/components/product-grid'

export default function SearchPageContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const [products, setProducts] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (query) {
      loadSearchResults()
    }
  }, [query])

  async function loadSearchResults() {
    try {
      setIsLoading(true)
      const results = await searchProducts(query, 50)
      setProducts(results)
    } catch (error) {
      console.error('Error searching products:', error)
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
              Search Results
            </h1>
            <p className="text-muted-foreground text-lg">
              {query && `Results for "${query}"`}
            </p>
          </div>
        </section>

        {/* Results Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-secondary animate-pulse rounded-lg h-80" />
              ))}
            </div>
          ) : products.length > 0 ? (
            <>
              <p className="text-muted-foreground mb-6">
                Found {products.length} product{products.length !== 1 ? 's' : ''}
              </p>
              <ProductGrid products={products} />
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                {query ? 'No products found for your search' : 'Enter a search term'}
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
