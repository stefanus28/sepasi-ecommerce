/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // FIX BUG #8: unoptimized tetap true + remotePatterns mendukung production domain
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
        pathname: "/uploads/**",
      },
      // Tambahkan domain Vercel admin saat deployment (ganti dengan domain asli)
      // {
      //   protocol: "https",
      //   hostname: "your-admin-app.vercel.app",
      //   pathname: "/uploads/**",
      // },
    ],
  },
}

export default nextConfig
