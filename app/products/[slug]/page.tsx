"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"
import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { Button } from "@/components/ui/button"
import { Minus, Plus, MessageCircle, ShoppingCart } from "lucide-react"
import { products, type Product } from "@/lib/products"
import { useCart, computeItemPrice, type Options, buildWhatsappLink } from "@/lib/cart"

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const base: Product = products[params.slug] || {
    name: "Produk",
    price: "$10",
    description: "Deskripsi produk belum tersedia.",
    ingredients: ["Bahan 1", "Bahan 2"],
    imageSrc: "/iced-drink-in-cafe.jpg",
    id: params.slug,
    priceIdr: 10000,
  }

  const [qty, setQty] = useState(1)
  const [imgIndex, setImgIndex] = useState(0)
  const images = useMemo(() => (base.images && base.images.length > 0 ? base.images : [base.imageSrc]), [base])

  const cupLocked = qty > 1

  const [opts, setOpts] = useState<Options>({
    ice: "normal",
    sugar: "normal",
    cup: "s",
    toppings: [],
  })

  const dec = () => setQty((q) => Math.max(1, q - 1))
  const inc = () => setQty((q) => q + 1)

  const getPriceForCup = (product: Product, cupSize: string): number => {
    if (product.id === "fresh-tea-lemonTea") {
      if (cupSize === "s") return 7000
      if (cupSize === "m") return 8000
      if (cupSize === "l") return 10000
    }
    return product.priceIdr || 10000
  }

  const basePriceIdr = getPriceForCup(base, opts.cup)
  const priceEach = computeItemPrice({ ...base, priceIdr: basePriceIdr }, opts)
  const total = priceEach * qty
  const waHref = useMemo(() => buildWhatsappLink([{ product: base, qty, options: opts }]), [base, qty, opts])

  const { addItem } = useCart()
  const addToCart = () => {
    addItem(base, qty, opts)
    setQty(1)
    setOpts({ ice: "normal", sugar: "normal", cup: "s", toppings: [] })
    setImgIndex(0)
  }

  const showToppingOptions = base.hasTopping === true
  const selectedToppings = opts.toppings
  const canAddMoreToppings = selectedToppings.length < 2

  const toppingOptions = [
    { id: "durian", label: "Durian" },
    { id: "icecream-pandan", label: "Ice Cream Pandan" },
    { id: "icecream-vanilla", label: "Ice Cream Vanilla" },
    { id: "icecream-coklat", label: "Ice Cream Coklat" },
    { id: "keju", label: "Keju" },
  ]

  return (
    <div className="min-h-dvh flex flex-col font-['Inria_Serif'] text-white">
      <Navbar />
      <main
        style={{
          background: "linear-gradient(to bottom, #FFE32F, #FF0000, #FFE32F)",
        }}
        className="flex-1"
      >
        <section className="mt-[60px] mx-auto max-w-6xl px-4 py-12 md:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 items-start">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl shadow-lg border border-white/20 backdrop-blur-sm">
                <Image
                  src={images[imgIndex] || "/placeholder.svg"}
                  alt={base.name}
                  width={640}
                  height={640}
                  className="h-auto w-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              {images.length > 1 && (
                <div className="mt-4 flex gap-3">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setImgIndex(i)}
                      className={`h-10 w-10 rounded-xl border-2 transition-all duration-300 ${
                        imgIndex === i
                          ? "border-[#FFC041] scale-110 shadow-md"
                          : "border-white/30 hover:border-[#FFC041]/60"
                      }`}
                      aria-label={`Gambar ${i + 1}`}
                      title={`Gambar ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6 bg-white/10 rounded-2xl p-8 shadow-lg backdrop-blur-sm border border-white/20">
              <h1 className="text-3xl md:text-4xl font-extrabold text-[#FFEFAE]" >
                {base.name}
              </h1>
              <p className="text-xl font-semibold text-[#FFD82C] drop-shadow">
                {new Intl.NumberFormat("id-ID", {
                  style: "currency",
                  currency: "IDR",
                  maximumFractionDigits: 0,
                }).format(priceEach)}{" "}
                <span className="text-sm text-white/70">(per gelas)</span>
              </p>
              <p className="text-white/90 italic">{base.description}</p>

              <div>
                <h3 className="font-semibold text-[#FFC041]">Ingredients</h3>
                <ul className="mt-2 list-disc pl-5 text-white/90 space-y-1">
                  {(base.ingredients || []).map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 space-y-6">
                <h3 className="font-semibold text-[#FFC041] text-lg">Custom Produk</h3>

                {base.hasCupOptions !== false && (
                  <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="">
                      <div className="text-sm mb-1 font-semibold text-white/90">Ice Level</div>
                      <div className="flex gap-2 flex-wrap">
                        {(["less", "normal"] as const).map((v) => (
                          <button
                            key={v}
                            className={`btn-rounded px-3 py-1 transition-all duration-200 ${
              opts.ice === v
                ? "bg-white/30 border border-[#FFC041]"
                : "bg-white/10 hover:bg-white/20"
            }`}
                            onClick={() => setOpts((o) => ({ ...o, ice: v }))}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                

                    <div>
      <div className="text-sm mb-1 font-semibold text-white/90">Sugar Level</div>
                      <div className="flex gap-2 flex-wrap">
                        {(["less", "normal"] as const).map((v) => (
                          <button
                            key={v}
            className={`btn-rounded px-3 py-1 transition-all duration-200 ${
              opts.sugar === v
                ? "bg-white/30 border border-[#FFC041]"
                : "bg-white/10 hover:bg-white/20"
            }`}
                            onClick={() => setOpts((o) => ({ ...o, sugar: v }))}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {base.hasCupOptions !== false && (
                  <div>
                    <div className="text-sm mb-1 font-semibold text-white/90">Cup Type</div>
                    <div className="flex gap-2 flex-wrap">
                      {(["s", "m", "l"] as const).map((v) => (
                        <button
                          key={v}
            className={`btn-rounded px-3 py-1 transition-all duration-200 ${
              opts.cup === v
                ? "bg-white/30 border border-[#FFC041]"
                : "bg-white/10 hover:bg-white/20"
            } text-white ${cupLocked && "opacity-50 cursor-not-allowed"}`}
                          onClick={() => {
                            if (cupLocked) return
                            setOpts((o) => ({ ...o, cup: v }))
                          }}
                          disabled={cupLocked}
                          title={v === "m" ? "+2k" : v === "l" ? "+4k" : "+0"}
                        >
                          {v.toUpperCase()}
                        </button>
                      ))}
                    </div>
                    {cupLocked && (
                      <p className="mt-1 text-xs text-white/80 italic">
                        Ukuran gelas terkunci saat jumlah &gt; 1. Tekan "Tambah ke Keranjang" untuk mereset dan memilih
                        ukuran lain.
                      </p>
                    )}
                  </div>
                )}

                {showToppingOptions && (
                  <div>
                    <div className="text-sm mb-1 font-semibold text-white/90">Pilih Topping (Maksimal 2)</div>
                    <div className="flex flex-wrap gap-2">
                      {toppingOptions.map((topping) => {
                        const active = opts.toppings.includes(topping.id)
                        const canSelect = active || canAddMoreToppings
                        return (
                          <button
                            key={topping.id}
              className={`btn-rounded px-3 py-1 transition-all duration-200 ${
                active
                  ? "bg-white/30 border border-[#FFC041]"
                  : "bg-white/10 hover:bg-white/20"
              }`}
                            onClick={() => {
                              if (!canSelect) return
                              setOpts((o) => ({
                                ...o,
                                toppings: active
                                  ? o.toppings.filter((x) => x !== topping.id)
                                  : [...o.toppings, topping.id],
                              }))
                            }}
                            disabled={!canSelect}
                          >
                            {topping.label}
                          </button>
                        )
                      })}
                    </div>
                    {!canAddMoreToppings && (
                      <p className="mt-1 text-xs text-white/80">Maksimal 2 topping sudah dipilih</p>
                    )}
                  </div>
                )}

                {!showToppingOptions && base.hasCupOptions !== false && (
                  <div>
                    <div className="text-sm mb-1">Additional Topping (+2k)</div>
                    <div className="flex flex-wrap gap-2">
                      {(["oreo", "natadecoco"] as const).map((t) => {
                        const active = opts.toppings.includes(t)
                        return (
                          <button
                            key={t}
                            className={`btn-rounded px-3 py-1 ${active ? "bg-white/30" : "bg-white/10"} text-white`}
                            onClick={() =>
                              setOpts((o) => ({
                                ...o,
                                toppings: active ? o.toppings.filter((x) => x !== t) : [...o.toppings, t],
                              }))
                            }
                          >
                            {t}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Button onClick={dec} className="btn-rounded bg-white/10 hover:bg-white/20 p-2">
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-10 text-center font-semibold">{qty}</span>
                <Button onClick={inc} className="btn-rounded bg-white/10  hover:bg-white/20 p-2">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <div className="text-white/90">
                Total:{" "}
                <strong className="text-[#FFD82C]">
                  {new Intl.NumberFormat("id-ID", {
                    style: "currency",
                    currency: "IDR",
                    maximumFractionDigits: 0,
                  }).format(total)}
                </strong>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-3">
                <Button
                  onClick={addToCart}
                  className="w-full md:w-auto flex items-center gap-2 justify-center rounded-xl bg-[#FF320A] hover:bg-[#FF4C1C] text-white font-bold border-2 border-[#FFC041] shadow-md hover:scale-[1.03] transition-transform"
                >
                  <ShoppingCart size={18} /> Tambah ke Keranjang
                </Button>
                <Link
                  href={waHref}
                  target="_blank"
                  className="w-full md:w-auto inline-flex items-center gap-2 justify-center rounded-xl bg-[#FFC041] text-black font-bold px-4 py-2 shadow-md hover:bg-[#FFD25C] hover:scale-[1.03] transition-transform"
                >
                  <MessageCircle size={18} /> Pesan via WhatsApp
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
