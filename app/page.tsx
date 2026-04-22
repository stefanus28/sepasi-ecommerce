"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

const categories = [
  "Shoes",
  "Leather Bags",
  "Furniture",
  "Home Decor",
  "Natural Skin Care",
  "Natural Cosmetics",
  "Recycled Products",
]

interface Product {
  id: number
  name: string
  category: string
  price: number
  description: string
  amazonLink: string
  images: { url: string }[]
}

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_API_URL || "http://localhost:3000"

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        // FIX BUG #5: Gunakan proxy API route sendiri, bukan hardcode localhost:3000
        const res = await fetch("/api/products")
        if (!res.ok) return
        const data: Product[] = await res.json()
        setFeaturedProducts(data.slice(0, 4))
      } catch (error) {
        console.error("Failed to load featured products:", error)
      }
    }
    loadFeatured()
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <Image
                src="/index.jpg"
                alt="Modern living space"
                width={600}
                height={600}
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <div className="space-y-4">
                <p className="text-teal-600 font-medium tracking-wide uppercase">Sustainable Living</p>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  Curated Products for Elegant Living
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Discover carefully selected lifestyle goods ranging from fashion to natural beauty. Each product is
                  chosen for its quality, sustainability, and contribution to elegant living.
                </p>
              </div>
              <div className="flex justify-center sm:justify-start">
                <Button asChild className="bg-teal-600 hover:bg-teal-700 text-white text-base font-semibold px-6 py-3 rounded-lg flex items-center gap-2">
                  <Link href="/catalog">
                    Explore Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Shop by Category</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/catalog?category=${encodeURIComponent(cat)}`}
                className="bg-white border border-gray-200 hover:border-teal-500 hover:text-teal-600 text-gray-700 text-sm font-medium px-4 py-2 rounded-full transition-colors"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Featured Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Link key={product.id} href="/catalog" className="group block">
                  <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden border border-gray-100">
                    <div className="relative overflow-hidden">
                      <Image
                        src={`${adminUrl}${product.images?.[0]?.url || "/placeholder.svg"}`}
                        alt={product.name}
                        width={300}
                        height={300}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-teal-600 font-medium mb-1">{product.category}</p>
                      <h3 className="font-semibold text-gray-900 text-sm truncate">{product.name}</h3>
                      <p className="text-teal-600 font-bold mt-1">${product.price.toFixed(2)}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild variant="outline" className="border-teal-600 text-teal-600 hover:bg-teal-50">
                <Link href="/catalog">View All Products <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
