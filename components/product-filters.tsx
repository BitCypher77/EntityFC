'use client'

import { useState } from 'react'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { ChevronDown } from 'lucide-react'

interface ProductFiltersProps {
  categories: any[]
  selectedCategory: string | null
  onCategoryChange: (categoryId: string | null) => void
  priceRange: [number, number]
  onPriceChange: (range: [number, number]) => void
  onSortChange: (sort: string) => void
}

export default function ProductFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
  onSortChange,
}: ProductFiltersProps) {
  const [expandedFilters, setExpandedFilters] = useState({
    categories: true,
    price: true,
  })

  const toggleFilter = (filterName: string) => {
    setExpandedFilters((prev) => ({
      ...prev,
      [filterName]: !prev[filterName],
    }))
  }

  return (
    <div className="space-y-6">
      {/* Categories Filter */}
      <div className="border-b border-border pb-6">
        <button
          onClick={() => toggleFilter('categories')}
          className="flex items-center justify-between w-full mb-4"
        >
          <h3 className="font-medium text-foreground">Categories</h3>
          <ChevronDown
            size={18}
            className={`transition-transform ${expandedFilters.categories ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedFilters.categories && (
          <div className="space-y-3">
            <button
              onClick={() => onCategoryChange(null)}
              className={`block text-sm ${
                selectedCategory === null
                  ? 'text-accent font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              All Categories
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`block text-sm ${
                  selectedCategory === category.id
                    ? 'text-accent font-medium'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Price Filter */}
      <div className="border-b border-border pb-6">
        <button
          onClick={() => toggleFilter('price')}
          className="flex items-center justify-between w-full mb-4"
        >
          <h3 className="font-medium text-foreground">Price</h3>
          <ChevronDown
            size={18}
            className={`transition-transform ${expandedFilters.price ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedFilters.price && (
          <div className="space-y-4">
            <Slider
              value={priceRange}
              onValueChange={(value) => onPriceChange([value[0], value[1]])}
              min={0}
              max={10000}
              step={100}
              className="w-full"
            />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">${priceRange[0].toLocaleString()}</span>
              <span className="text-muted-foreground">${priceRange[1].toLocaleString()}</span>
            </div>
          </div>
        )}
      </div>

      {/* Clear Filters */}
      <Button
        variant="outline"
        className="w-full bg-transparent"
        onClick={() => {
          onCategoryChange(null)
          onPriceChange([0, 10000])
        }}
      >
        Clear Filters
      </Button>
    </div>
  )
}
