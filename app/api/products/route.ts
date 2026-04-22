// app/api/products/route.ts (ecommerce proxy)
// FIX BUG #5: Gunakan env variable, bukan hardcode localhost:3000
import { NextResponse } from "next/server"

export async function GET() {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_API_URL || "http://localhost:3000"

  try {
    const res = await fetch(`${adminUrl}/api/products`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      next: { revalidate: 30 }, // cache 30 detik
    })

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch from admin" }, { status: res.status })
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    console.error("Error proxying products:", err)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
