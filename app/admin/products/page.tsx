'use client'

import { useState, useEffect } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, Edit2, Trash2, Search } from 'lucide-react'

export default function ProductManagementPage() {
  const [products, setProducts] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isAddingProduct, setIsAddingProduct] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: '',
    price: '',
    stock: '',
    description: '',
  })

  useEffect(() => {
    // Load products from database
    loadProducts()
  }, [])

  const loadProducts = async () => {
    // Placeholder - would fetch from Supabase
    const mockProducts = [
      { id: '1', name: 'Silk Midi Dress', brand: 'Gucci', category: 'Clothing', price: '$1,250', stock: 45, sales: 142 },
      { id: '2', name: 'Black Leather Bag', brand: 'Prada', category: 'Bags', price: '$1,895', stock: 28, sales: 118 },
      { id: '3', name: 'Woven Pumps', brand: 'Bottega Veneta', category: 'Shoes', price: '$750', stock: 5, sales: 94 },
    ]
    setProducts(mockProducts)
  }

  const handleAddProduct = async () => {
    if (!formData.name || !formData.price) {
      alert('Please fill in required fields')
      return
    }
    // Would save to Supabase
    setFormData({ name: '', brand: '', category: '', price: '', stock: '', description: '' })
    setIsAddingProduct(false)
  }

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-serif font-bold text-foreground">Product Management</h1>
            <Button onClick={() => setIsAddingProduct(true)} className="gap-2">
              <Plus size={18} />
              Add Product
            </Button>
          </div>

          {/* Add Product Form */}
          {isAddingProduct && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Add New Product</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <Label htmlFor="name">Product Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter product name"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="brand">Brand</Label>
                    <Input
                      id="brand"
                      value={formData.brand}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      placeholder="Enter brand name"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <select
                      id="category"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full mt-2 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="">Select Category</option>
                      <option value="clothing">Clothing</option>
                      <option value="shoes">Shoes</option>
                      <option value="bags">Bags</option>
                      <option value="accessories">Accessories</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="price">Price</Label>
                    <Input
                      id="price"
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="Enter price"
                      className="mt-2"
                    />
                  </div>
                </div>
                <div className="mb-6">
                  <Label htmlFor="description">Description</Label>
                  <textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Enter product description"
                    className="w-full mt-2 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    rows={4}
                  />
                </div>
                <div className="flex gap-4">
                  <Button onClick={handleAddProduct}>Save Product</Button>
                  <Button variant="outline" onClick={() => setIsAddingProduct(false)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Products Table */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-border bg-secondary/50">
                    <tr>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground">Product Name</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground">Brand</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground">Category</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground">Price</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground">Stock</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground">Sales</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className="border-b border-border hover:bg-secondary/50 transition">
                        <td className="py-4 px-6 font-medium text-foreground">{product.name}</td>
                        <td className="py-4 px-6 text-foreground">{product.brand}</td>
                        <td className="py-4 px-6 text-foreground">{product.category}</td>
                        <td className="py-4 px-6 font-serif text-foreground">{product.price}</td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 rounded text-xs font-medium ${
                            product.stock > 20 ? 'bg-accent/20 text-accent' : 'bg-red-500/20 text-red-600'
                          }`}>
                            {product.stock} units
                          </span>
                        </td>
                        <td className="py-4 px-6 text-foreground">{product.sales}</td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" className="gap-1">
                              <Edit2 size={16} />
                            </Button>
                            <Button variant="ghost" size="sm" className="gap-1 text-red-600">
                              <Trash2 size={16} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
