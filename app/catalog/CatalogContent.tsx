"use client"

import { ExternalLink } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import Image from "next/image"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Product {
  id: number
  name: string
  category: string
  price: number
  description: string
  amazonLink: string
  images: { url: string }[]
}

export default function CatalogContent() {
  const [searchTerm, setSearchTerm] = useState("")
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)
  const searchParams = useSearchParams()
  const categoryFromURL = searchParams.get("category")

  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_API_URL || "http://localhost:3000"

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setIsLoading(true)
        setError(false)
        const res = await fetch("/api/products")
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`)
        const data = await res.json()
        setProducts(Array.isArray(data) ? data : [])
      } catch (err) {
        console.error("Failed to fetch products", err)
        setError(true)
      } finally {
        setIsLoading(false)
      }
    }
    loadProducts()
  }, [])

  const handleAmazonClick = async (productId: number) => {
    try {
      await fetch(`${adminUrl}/api/clicks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      })
    } catch (err) {
      console.error("Failed to record click:", err)
    }
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFromURL
      ? product.category.toLowerCase() === categoryFromURL.toLowerCase()
      : true
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Catalog</h1>
          {categoryFromURL && (
            <p className="text-sm text-teal-600 mb-6">
              Showing products in category: <strong>{categoryFromURL}</strong>
            </p>
          )}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search products or categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
        </div>

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-gray-100 rounded-lg h-80 animate-pulse" />
            ))}
          </div>
        )}

        {error && !isLoading && (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">⚠️</div>
            <p className="text-red-500 text-lg font-medium">Gagal memuat produk.</p>
            <p className="text-gray-500 mt-2">Silakan coba refresh halaman.</p>
            <Button onClick={() => window.location.reload()} className="mt-4 bg-teal-600 hover:bg-teal-700">
              Coba Lagi
            </Button>
          </div>
        )}

        {!isLoading && !error && filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Tidak ada produk yang ditemukan.</p>
          </div>
        )}

        {!isLoading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group">
                <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden border border-gray-100">
                  <div className="relative overflow-hidden h-64">
                    <Image
                      src={
                        product.images?.[0]?.url
                          ? `${adminUrl}${product.images[0].url}`
                          : "/placeholder.jpg"
                      }
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-teal-600 text-white text-xs px-2 py-1 rounded-full">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1 truncate">{product.name}</h3>
                    <p className="text-teal-600 font-bold mb-3">${product.price.toFixed(2)}</p>
                    <a
                      href={product.amazonLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleAmazonClick(product.id)}
                      className="inline-flex items-center gap-1 w-full justify-center bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Beli di Amazon
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
