"use client"

import Image from "next/image"
import { ExternalLink, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"

interface Product {
  id: number
  name: string
  category: string
  price: number
  description: string
  amazonLink: string
  images: { url: string }[]
}

export default function ProductDetail() {
  const { id } = useParams() as { id: string }
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  // FIX BUG H: gunakan env variable bukan hardcode localhost
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_API_URL || "http://localhost:3000"

  useEffect(() => {
    if (!id) return
    const loadProduct = async () => {
      try {
        setIsLoading(true)
        // FIX BUG H: fetch via proxy API ecommerce, bukan langsung ke localhost:3000
        const res = await fetch(`/api/products/${id}`)
        if (!res.ok) throw new Error("Product not found")
        const data = await res.json()
        setProduct(data)
      } catch (err) {
        console.error("Error loading product:", err)
        setError(true)
      } finally {
        setIsLoading(false)
      }
    }
    loadProduct()
  }, [id])

  // FIX BUG H: click tracking pakai env variable
  const handleAmazonClick = async () => {
    if (!product) return
    try {
      await fetch(`${adminUrl}/api/clicks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id }),
      })
    } catch (err) {
      console.error("Failed to record click:", err)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4" />
          <p className="text-gray-500">Loading product...</p>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">😕</div>
          <p className="text-gray-700 text-lg font-medium">Produk tidak ditemukan.</p>
          <Button onClick={() => router.push("/catalog")} className="mt-4 bg-teal-600 hover:bg-teal-700">
            <ArrowLeft className="mr-2 h-4 w-4" /> Kembali ke Catalog
          </Button>
        </div>
      </div>
    )
  }

  // FIX BUG H: guard images array kosong agar tidak crash
  const hasImages = product.images && product.images.length > 0
  const currentImageUrl = hasImages
    ? `${adminUrl}${product.images[selectedIndex]?.url || product.images[0].url}`
    : "/placeholder.jpg"

  return (
    <div className="min-h-screen bg-white py-10 px-4 max-w-7xl mx-auto">
      <Button
        variant="ghost"
        onClick={() => router.push("/catalog")}
        className="mb-6 text-gray-600 hover:text-teal-600"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Catalog
      </Button>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="w-full h-[400px] relative rounded-xl overflow-hidden border bg-gray-50">
            <Image
              src={currentImageUrl}
              alt={product.name}
              fill
              className="object-contain"
            />
          </div>

          {/* Thumbnails — hanya tampil jika ada lebih dari 1 gambar */}
          {hasImages && product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedIndex(idx)}
                  className={`flex-shrink-0 w-20 h-20 relative border-2 rounded-md overflow-hidden transition-colors ${
                    idx === selectedIndex ? "border-teal-600" : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <Image
                    src={`${adminUrl}${img.url}`}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <span className="inline-block bg-teal-100 text-teal-800 text-sm px-3 py-1 rounded-full">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
          <p className="text-2xl font-bold text-teal-600">${product.price.toFixed(2)}</p>

          {product.description && (
            <div>
              <h2 className="text-lg font-semibold mb-2">Description</h2>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>
          )}

          <Button
            className="w-full bg-teal-600 hover:bg-teal-700 text-white text-base font-semibold py-3 flex items-center justify-center gap-2"
            onClick={() => {
              handleAmazonClick()
              window.open(product.amazonLink, "_blank", "noopener,noreferrer")
            }}
          >
            Buy on Amazon
            <ExternalLink className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
