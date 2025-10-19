"use client"

import { useMemo, useState } from "react"
import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"
import { products } from "@/lib/products"
import { useSearchParams } from "next/navigation"

type Category = "all" | "fresh-milk" | "fresh-tea" | "fresh-fruit"

export default function MenuPage() {
  const [cat, setCat] = useState<Category>("all")
  const searchParams = useSearchParams()
  const searchQuery = searchParams.get("search") || ""

  const list = useMemo(() => Object.entries(products), [])
  const filtered = useMemo(() => {
    let result = list.filter(([, p]) => (cat === "all" ? true : p.category === cat))
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase()
      result = result.filter(([, p]) => p.name.toLowerCase().includes(q))
    }
    return result
  }, [list, cat, searchQuery])

  const fmt = (n?: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n || 0)

  return (
    <div className="min-h-dvh flex flex-col">
      <Navbar />
      <main
        style={{
          background: "linear-gradient(to bottom, #FFE32F, #FF0000, #FFE32F)",
        }}
      >
  <section className="mx-auto max-w-6xl px-4 py-12 md:py-16 text-white">
    <header className="text-center">
      <h1
        className="text-4xl mt-[50px] md:text-5xl font-extrabold drop-shadow"
        style={{
          fontFamily: "'Inria Serif', serif",
          textShadow: "3px 3px 6px rgba(0,0,0,0.6)",
        }}
      >
        Our Menu
      </h1>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button
                onClick={() => setCat("all")}
                className={`btn-rounded  ${
                  cat === "all" ? "opacity-90" : "opacity-80"
                } `}
                style={{
                  backgroundColor: "#FF871D",
                  border: "1px solid white",
                  boxShadow: "0 4px 0 rgba(0,0,0,0.3)",
                  color: "white",
                }}
              >
                Semua
              </Button>
              <Button
                onClick={() => setCat("fresh-milk")}
                className={`btn-rounded ${
                  cat === "fresh-milk" ? "opacity-90" : "opacity-80"
                }`}
                style={{
                  backgroundColor: "#FF871D",
                  border: "1px solid white",
                  boxShadow: "0 4px 0 rgba(0,0,0,0.3)",
                  color: "white",
                }}
              >
                Fresh Milk
              </Button>

              <Button
                onClick={() => setCat("fresh-tea")}
                className={`btn-rounded ${
                  cat === "fresh-tea" ? "opacity-90" : "opacity-80"
                }`}
                style={{
                  backgroundColor: "#FF871D",
                  border: "1px solid white",
                  boxShadow: "0 4px 0 rgba(0,0,0,0.3)",
                  color: "white",
                }}
              >
                Fresh Tea
              </Button>
              <Button
                onClick={() => setCat("fresh-fruit")}
                className={`btn-rounded ${
                  cat === "fresh-fruit" ? "opacity-90" : "opacity-80"
                }`}
                style={{
                  backgroundColor: "#FF871D",
                  border: "1px solid white",
                  boxShadow: "0 4px 0 rgba(0,0,0,0.3)",
                  color: "white",
                }}
              >
                Fresh Fruit
              </Button>
            </div>
          </header>

          <section className="mt-12">
            <h2 className="text-2xl font-bold drop-shadow">
              {searchQuery ? `Hasil Pencarian: "${searchQuery}"` : "Produk"}
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filtered.length > 0 ? (
                filtered.map(([slug, p]) => (
                  <ProductCard
                    key={slug}
                    name={p.name}
                    price={fmt(p.priceIdr)}
                    slug={slug}
                    imageSrc={p.imageSrc}
                    images={p.images}
                  />
                ))
              ) : (
                <p className="col-span-full text-center text-white/70 py-8">Produk tidak ditemukan</p>
              )}
            </div>
          </section>
        </section>
      </main>
      <Footer />
    </div>
  )
}
