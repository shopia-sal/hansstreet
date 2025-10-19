"use client"

import type React from "react"

import { useMemo, useState } from "react"
import { products as allProducts } from "@/lib/products"
import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CupSoda, Clock, Star, Search } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { ProductCard } from "@/components/product-card"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const [query, setQuery] = useState("")
  const router = useRouter()

  const items = useMemo(() => {
    const arr = Object.entries(allProducts).map(([slug, p]) => ({ slug, ...p }))
    const q = query.trim().toLowerCase()
    const byQuery = arr.filter((p) => !q || p.name.toLowerCase().includes(q))
    const best = byQuery.filter((p: any) => p.bestSeller === true)
    return best.length ? best : byQuery.slice(0, 4)
  }, [query])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const searchTerm = query.trim()
    if (searchTerm) {
      router.push(`/menu?search=${encodeURIComponent(searchTerm)}`)
    }
  }

  return (
    <div className="min-h-dvh flex flex-col">
      <Navbar />
      <main className="bg-brand-gradient">
<section
  className="section-hero px-4 py-12 md:py-20 relative"
  style={{
    backgroundImage: `url('/images/bg-hero.png')`, // pakai gambar kamu sendiri
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    color: "#fff",
    fontFamily: "'Inria Serif', serif",
  }}
>
  {/* Overlay lembut agar teks tetap kontras */}
  <div/>

  <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
    <div>
      <h1
  className="text-6xl md:text-8xl font-extrabold drop-shadow text-balance leading-tight"
  style={{
    textShadow: "2px 2px 4px rgba(0,0,0,0.9)",
    display: "flex",
    flexDirection: "column",
    lineHeight: "1.1",
  }}
>
  <span style={{ color: "#FFFFFF" }}>Hans Street</span>
  <span style={{ color: "#FFC041" }}>Cafe</span>
</h1>


      <p
        className="mt-4 text-base md:text-lg max-w-prose leading-relaxed italic"
        style={{
          color: "#CECECE",
        }}
      >
        Tempat terbaik untuk melepas penat sambil menikmati minuman berkualitas
        dalam suasana nyaman dan kekinian.
      </p>

      <form
        onSubmit={handleSearch}
        className="mt-8 flex w-full max-w-md items-center"
        role="search"
        aria-label="Pencarian minuman"
        style={{
          backgroundColor: "#FF320A",
          borderRadius: "10px",
          border: "2px solid #FFFFFF",
          padding: "0.4rem 0.6rem",
        }}
      >
        <Search
          size={22}
          style={{
            color: "#FFC506",
            marginLeft: "8px",
            marginRight: "8px",
          }}
        />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari minuman..."
          className="border-0 bg-transparent focus-visible:ring-0 text-sm md:text-base placeholder:italic placeholder-black flex-1"
          style={{
            color: "black",
            caretColor: "black",
          }}
        />

        <Button
          type="submit"
          className="rounded-[10px] ml-2 font-semibold"
          style={{
            backgroundColor: "#FFC506",
            color: "#8B0000",
          }}
        >
          Cari
        </Button>
      </form>
    </div>

    <div className="flex justify-center md:justify-end">
      <Image
        src="/images/product-carousel.png"
        alt="Minuman andalan"
        width={500}
        height={500}
        style={{
    objectFit: "contain",
    position: "relative",
    right: "-40px", 
    filter: "drop-shadow(5px 8px 8px rgba(255, 255, 255, 0.6))",
  }}
      />
    </div>
  </div>
</section>

<section className="w-full bg-gradient-to-b from-[#FF0000] to-[#FF3C0C] py-16 md:py-20 text-center">
  <div className="max-w-6xl mx-auto px-4">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
      <div className="text-white flex flex-col items-center">
        <div className="feature-icon mb-4 text-4xl drop-shadow-lg">
          <CupSoda />
        </div>
        <h3 className="text-lg md:text-xl font-semibold">Kualitas Premium</h3>
        <p className="mt-2 text-white/90 text-sm md:text-base italic">
          Bahan-bahan segar pilihan diracik sempurna untuk rasa terbaik.
        </p>
      </div>

      <div className="text-white flex flex-col items-center">
        <div className="feature-icon mb-4 text-4xl drop-shadow-lg">
          <Clock />
        </div>
        <h3 className="text-lg md:text-xl font-semibold">Layanan Cepat</h3>
        <p className="mt-2 text-white/90 text-sm md:text-base italic">
          Tim siap menyajikan minuman favorit Anda dengan sigap.
        </p>
      </div>

      <div className="text-white flex flex-col items-center">
        <div className="feature-icon mb-4 text-4xl drop-shadow-lg">
          <Star />
        </div>
        <h3 className="text-lg md:text-xl font-semibold">Mudah Dijangkau</h3>
        <p className="mt-2 text-white/90 text-sm md:text-base italic">
          Lokasi strategis di pinggir jalan, siap menemani aktivitas Anda.
        </p>
      </div>
    </div>
  </div>
</section>
          
<section className="section-products w-full bg-gradient-to-b from-[#FF3C0C] to-[#FFE32F] py-16 md:py-20">
<div className="max-w-6xl mx-auto px-4">
  <div className="flex justify-center items-center mb-8">
      <div className="w-2 h-8 bg-[#FFD42C] mr-3 rounded-full"></div>
      <h2 className="text-2xl md:text-3xl font-bold text-[#FFD42C] drop-shadow text-center">
        Produk Unggulan
      </h2>
    </div>
    <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {items.map((p) => (
                <ProductCard
                  key={p.slug}
                  name={p.name}
                  price={
                    p.priceIdr
                      ? new Intl.NumberFormat("id-ID", {
                          style: "currency",
                          currency: "IDR",
                          maximumFractionDigits: 0,
                        }).format(p.priceIdr)
                      : p.price
                  }
                  slug={p.slug}
                  imageSrc={p.imageSrc}
                  images={p.images}
                />
              ))}
            </div>
            <Link href="/menu" className="mt-10 inline-block btn-brand">
              Lihat Semua Produk
            </Link>
          </div>
        </section>
         
      </main>
      <Footer />
    </div>
  )
}
