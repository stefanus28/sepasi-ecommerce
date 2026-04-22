// FIX: loading.tsx sebelumnya return null — menyebabkan blank screen saat loading
// Sekarang menampilkan skeleton cards yang proporsional
export default function Loading() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="h-10 w-48 bg-gray-200 rounded mx-auto mb-6 animate-pulse" />
          <div className="h-10 max-w-md mx-auto bg-gray-200 rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="rounded-lg overflow-hidden border border-gray-100 shadow-sm">
              <div className="h-64 bg-gray-200 animate-pulse" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
                <div className="h-4 bg-gray-200 rounded animate-pulse w-1/3" />
                <div className="h-9 bg-gray-200 rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
