import { Suspense } from "react"
import CatalogContent from "./CatalogContent"

// FIX BUG G: useSearchParams() wajib dibungkus Suspense di Next.js App Router
// Tanpa ini build akan error/warn dan halaman tidak render saat SSR
export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading catalog...</p>
      </div>
    }>
      <CatalogContent />
    </Suspense>
  )
}
