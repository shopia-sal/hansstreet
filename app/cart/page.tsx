"use client"

import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { useCart, buildWhatsappLink, computeItemPrice } from "@/lib/cart"
import Link from "next/link"

export default function CartPage() {
  const { items, subtotal, setQtyAt, removeAt, clear, updateOptionsAt } = useCart()
  const waHref = buildWhatsappLink(items)

  return (
    <div className="min-h-dvh flex flex-col bg-gradient-to-br from-[#FD9002] via-[#FDCB2E] to-[#FDFD40] text-black">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 flex-1">
        <h1 className="mt-[100px] text-3xl md:text-4xl font-bold text-white drop-shadow-[1px_1px_3px_rgba(0,0,0,0.6)] text-center">
          Keranjang
        </h1>
        {items.length === 0 ? (
          <div className="mt-10 text-center space-y-4">
            <p className="text-[#333] italic">Keranjang Anda kosong.</p>
            <Link
              className="inline-block px-5 py-2 rounded-lg bg-white text-[#FD9002] font-semibold shadow-md border border-[#FD9002] hover:bg-[#FD9002] hover:text-white transition"
              href="/menu"
            >
              Belanja Produk
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-8 space-y-6">
              {items.map(({ product, qty, options }, idx) => (
                <div key={`${product.id}-${idx}`} 
                  className="p-5 rounded-2xl bg-white/70 border border-white/50 shadow-lg backdrop-blur-sm hover:bg-white/80 transition-all duration-300 space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <img
                      src={product.imageSrc || "/placeholder.svg?height=64&width=64&query=product"}
                      alt={product.name}
                      className="w-20 h-20 rounded-xl object-contain bg-white border border-[#FDDC3A]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-lg text-[#FD9002] drop-shadow-[1px_1px_1px_rgba(0,0,0,0.3)]">{product.name}</div>
                      <div className="text-sm text-[#333] break-words">
                        {new Intl.NumberFormat("id-ID", {
                          style: "currency",
                          currency: "IDR",
                          maximumFractionDigits: 0,
                        }).format(computeItemPrice(product, options))}{" "}
                        × {qty}{" "}
                        <span className="ml-2 font-semibold text-[#B85C00]">
                          ={" "}
                          {new Intl.NumberFormat("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            maximumFractionDigits: 0,
                          }).format(computeItemPrice(product, options) * qty)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <input
                        type="number"
                        min={1}
                        value={qty}
                        onChange={(e) => setQtyAt(idx, Number.parseInt(e.target.value || "1", 10))}
                        className="w-16 border border-[#FD9002] rounded-lg bg-transparent text-center text-black py-1 text-sm focus:ring-2 focus:ring-[#FD9002] outline-none transition"
                        aria-label="Jumlah"
                      />
                      <button 
                        className="text-[#B71C1C] hover:text-white bg-[#FF5252]/30 hover:bg-[#FF5252]/60 rounded-full w-7 h-7 flex items-center justify-center transition-all duration-200"
                        onClick={() => removeAt(idx)}
                        aria-label="Hapus">
                        {"\u2715"}
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Show Cup, Ice, Sugar only if product has cup options */}
                    {product.hasCupOptions !== false && (
                      <>
                        <fieldset className="space-y-2">
                          <legend className="text-sm font-semibold text-[#B85C00]">Cup</legend>
                          <div className="flex gap-2 flex-wrap">
                            {(["s", "m", "l"] as const).map((v) => (
                              <button
                                key={v}
                                className={`px-3 py-1.5 rounded-full text-sm border transition-all duration-200 ${
                              options?.cup === v
                                ? "bg-[#FD9002]/20 border-[#FD9002] text-[#FD9002]"
                                : "bg-white/50 border-transparent hover:bg-white/70"
                            }`}
                                onClick={() =>
                                  updateOptionsAt(idx, {
                                    ice: options?.ice || "normal",
                                    sugar: options?.sugar || "normal",
                                    cup: v,
                                    toppings: options?.toppings || [],
                                  })
                                }
                              >
                                {v.toUpperCase()}
                              </button>
                            ))}
                          </div>
                        </fieldset>
                        <fieldset className="space-y-2">
                          <legend className="text-sm font-semibold text-[#B85C00]">Ice</legend>
                          <div className="flex gap-2">
                            {(["less", "normal"] as const).map((v) => (
                              <button
                                key={v}
                                className={`px-3 py-1.5 rounded-full text-sm border transition-all duration-200 ${
                              options?.ice === v
                                ? "bg-[#FD9002]/20 border-[#FD9002] text-[#FD9002]"
                                : "bg-white/50 border-transparent hover:bg-white/70"
                            }`}
                                onClick={() =>
                                  updateOptionsAt(idx, {
                                    ice: v,
                                    sugar: options?.sugar || "normal",
                                    cup: options?.cup || "s",
                                    toppings: options?.toppings || [],
                                  })
                                }
                              >
                                {v}
                              </button>
                            ))}
                          </div>
                        </fieldset>
                        <fieldset className="space-y-2">
                          <legend className="text-sm font-semibold text-[#B85C00]">Sugar</legend>
                          <div className="flex gap-2 flex-wrap">
                            {(["less", "normal"] as const).map((v) => (
                              <button
                                key={v}
                            className={`px-3 py-1.5 rounded-full text-sm border transition-all duration-200 ${
                              options?.sugar === v
                                ? "bg-[#FD9002]/20 border-[#FD9002] text-[#FD9002]"
                                : "bg-white/50 border-transparent hover:bg-white/70"
                            }`}
                                onClick={() =>
                                  updateOptionsAt(idx, {
                                    ice: options?.ice || "normal",
                                    sugar: v,
                                    cup: options?.cup || "s",
                                    toppings: options?.toppings || [],
                                  })
                                }
                              >
                                {v}
                              </button>
                            ))}
                          </div>
                        </fieldset>
                      </>
                    )}

                    {/* Show topping options based on product type */}
                    {product.hasTopping === true ? (
                      <fieldset className="space-y-2">
                        <legend className="text-sm font-semibold text-[#B85C00]">Topping (Max 2)</legend>
                        <div className="flex flex-wrap gap-2">
                          {(["durian", "icecream-pandan", "icecream-vanilla", "icecream-coklat", "keju"] as const).map(
                            (t) => {
                              const active = options?.toppings?.includes(t)
                              const canSelect = active || (options?.toppings?.length || 0) < 2
                              const next = active
                                ? (options?.toppings || []).filter((x) => x !== t)
                                : [...(options?.toppings || []), t]
                              return (
                                <button
                                  key={t}
                              className={`px-3 py-1.5 rounded-full text-sm border transition-all duration-200 ${
                                active
                                  ? "bg-[#FD9002]/20 border-[#FD9002] text-[#FD9002]"
                                  : "bg-white/50 border-transparent hover:bg-white/70"
                              }`}
                                  onClick={() => {
                                    if (!canSelect) return
                                    updateOptionsAt(idx, {
                                      ice: options?.ice || "normal",
                                      sugar: options?.sugar || "normal",
                                      cup: options?.cup || "s",
                                      toppings: next,
                                    })
                                  }}
                                  disabled={!canSelect}
                                >
                                  {t.replace("-", " ")}
                                </button>
                              )
                            },
                          )}
                        </div>
                      </fieldset>
                    ) : product.hasCupOptions !== false ? (
                      <fieldset>
                        <legend className="text-sm font-medium mb-1">Topping (+2k)</legend>
                        <div className="flex flex-wrap gap-2">
                          {(["oreo", "natadecoco"] as const).map((t) => {
                            const active = options?.toppings?.includes(t)
                            const next = active
                              ? (options?.toppings || []).filter((x) => x !== t)
                              : [...(options?.toppings || []), t]
                            return (
                              <button
                                key={t}
                                className={`btn-rounded px-3 py-1 text-sm ${active ? "bg-black/10" : "bg-black/5"}`}
                                onClick={() =>
                                  updateOptionsAt(idx, {
                                    ice: options?.ice || "normal",
                                    sugar: options?.sugar || "normal",
                                    cup: options?.cup || "s",
                                    toppings: next,
                                  })
                                }
                              >
                                {t}
                              </button>
                            )
                          })}
                        </div>
                      </fieldset>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#B85C00]/30 pt-6">
              <div className="text-lg text-[#5A3A00]">
                Subtotal:{" "}
                <strong className="text-[#FD9002]">
                  {new Intl.NumberFormat("id-ID", {
                    style: "currency",
                    currency: "IDR",
                    maximumFractionDigits: 0,
                  }).format(subtotal)}
                </strong>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <button className="w-full sm:w-auto px-5 py-2 rounded-lg border border-[#B71C1C] text-[#B71C1C] hover:bg-[#B71C1C]/10 transition" onClick={clear}>
                  Kosongkan
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2 rounded-lg bg-gradient-to-r from-[#FD9002] to-[#FDFD40] text-black font-semibold shadow-md hover:scale-105 transition-transform"
                >
                  Checkout via WhatsApp
                </a>
              </div>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}
