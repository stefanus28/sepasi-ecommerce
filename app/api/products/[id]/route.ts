// Proxy route — forward request ke admin API
import { NextResponse } from "next/server"

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_API_URL || "http://localhost:3000"
  try {
    const res = await fetch(`${adminUrl}/api/products/${params.id}`, {
      cache: "no-store",
    })
    if (!res.ok) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }
    const data = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    console.error("Error proxying product detail:", err)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
