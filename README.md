# 🛒 Sepasi Ecommerce

> Storefront publik katalog produk affiliate dengan click tracking ke Amazon — dibangun dengan Next.js 15.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)

---

## ✨ Fitur

- 🛍️ **Katalog produk** yang di-fetch dari Sepasi Admin API
- 🔗 **Affiliate click tracking** — setiap klik Amazon tercatat otomatis
- 🔍 **Filter & pencarian** produk berdasarkan kategori
- 📱 **Responsive design** — mobile-first dengan Tailwind CSS
- ⚡ **Static + dynamic rendering** dengan Next.js App Router

---

## 🧰 Tech Stack

| Layer | Teknologi |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Data Source | Sepasi Admin REST API |

---

## 🚀 Setup Lokal

### Prasyarat

> Pastikan **Sepasi Admin** sudah berjalan di `http://localhost:3000` sebelum menjalankan ecommerce ini.

### 1. Clone dan install dependencies

```bash
git clone https://github.com/username/sepasi-ecommerce.git
cd sepasi-ecommerce
pnpm install
```

### 2. Setup environment variables

```bash
cp .env.example .env.local
```

Buka `.env.local` dan isi value berikut:

```env
NEXT_PUBLIC_ADMIN_API_URL=http://localhost:3000
```

### 3. Jalankan dev server

```bash
pnpm dev -- -p 3001
# Buka http://localhost:3001
```

---

## ⚙️ Environment Variables

| Variable | Deskripsi | Dev | Prod |
|---|---|---|---|
| `NEXT_PUBLIC_ADMIN_API_URL` | URL Sepasi Admin (sumber data produk & click tracking) | `http://localhost:3000` | `https://sepasi-admin.vercel.app` |

> ⚠️ **Jangan pernah commit `.env.local` ke GitHub!** File ini sudah di-ignore di `.gitignore`.

---

## ☁️ Deploy ke Vercel

> ⚠️ **Deploy [Sepasi Admin](https://github.com/username/sepasi-admin) terlebih dahulu** dan catat URL Vercel-nya.

1. Push repo ini ke GitHub
2. Buka [vercel.com](https://vercel.com) → **New Project** → import repo
3. Tambahkan environment variable:
   - `NEXT_PUBLIC_ADMIN_API_URL` = URL Vercel dari Sepasi Admin (contoh: `https://sepasi-admin.vercel.app`)
4. Klik **Deploy**

---

## 📁 Struktur Project

```
sepasi-ecommerce/
├── app/
│   ├── page.tsx          # Halaman utama katalog produk
│   └── ...
├── components/           # Komponen UI
├── public/               # Asset statis
└── .env.example          # Template environment variables
```

---

## 🔗 Related Project

- [**Sepasi Admin**](https://github.com/stefanus28/sepasi-admin) — Backend admin panel & REST API yang menjadi sumber data untuk storefront ini