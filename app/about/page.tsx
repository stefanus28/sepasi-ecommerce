import Image from "next/image"

export default function About() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About Sepasi</h1>
        </div>

        <div className="space-y-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-600 leading-relaxed">
                Sepasi was born from a simple belief: that beautiful, sustainable products should be accessible to
                everyone. We curate high-quality lifestyle goods that embody our commitment to elegance,
                sustainability, and conscious living.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Every product in our collection is carefully selected based on strict criteria for quality,
                environmental impact, and design excellence. We partner with trusted platforms through affiliate
                marketing to ensure you have access to the best products while supporting sustainable practices.
              </p>
            </div>
            <div>
              {/* FIX: hapus query params ?height=400&width=500 — tidak valid di Next.js Image */}
              <Image
                src="/about.jpeg"
                alt="Calm workspace with natural materials"
                width={500}
                height={400}
                className="rounded-lg shadow-lg w-full object-cover"
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Sustainability",
                  desc: "We prioritize products that are environmentally responsible and support sustainable practices.",
                },
                {
                  title: "Quality",
                  desc: "Every item is selected for its superior craftsmanship and durability, ensuring lasting value.",
                },
                {
                  title: "Design",
                  desc: "We believe in the power of beautiful design to enhance daily life and create meaningful experiences.",
                },
              ].map((v) => (
                <div key={v.title} className="text-center">
                  <h3 className="text-xl font-semibold text-teal-600 mb-3">{v.title}</h3>
                  <p className="text-gray-600">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
              To make sustainable, elegant living accessible to everyone by curating the finest products and
              connecting conscious consumers with trusted brands. We believe that small choices can make a big
              difference, and we&apos;re here to make those choices easier for you.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
