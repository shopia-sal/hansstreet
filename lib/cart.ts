"use client"

import useSWR from "swr"
import type { Product } from "@/lib/products"

export type CupSize = "s" | "m" | "l"
export type Level = "less" | "normal"
export type Options = {
  ice: Level
  sugar: Level
  cup: CupSize
  toppings: Array<"oreo" | "natadecoco">
}
type CartItem = { product: Product; qty: number; options?: Options }
type CartState = CartItem[]
const STORAGE_KEY = "hansstreet_cart_v1"

const fetcher = () => {
  if (typeof window === "undefined") return [] as CartState
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as CartState) : []
  } catch {
    return []
  }
}
const save = (cart: CartState) => {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
}

export function computeExtras(product: Product | undefined, options?: Options) {
  if (!options) return 0
  let extra = 0
  if (options.cup === "m") extra += 2000
  if (options.cup === "l") extra += 4000
  if (options.toppings?.length && product?.hasTopping !== true) {
    extra += options.toppings.length * 2000
  }
  return extra
}

export function computeItemPrice(p: Product, options?: Options) {
  return (p.priceIdr || 0) + computeExtras(p, options)
}

export function useCart() {
  const { data, mutate } = useSWR<CartState>(STORAGE_KEY, fetcher, { fallbackData: [] })
  const items = data || []

  const addItem = (product: Product, qty = 1, options?: Options) => {
    const next = [...items]
    const id = product.id || ""
    const sig = JSON.stringify(options || {})
    const idx = next.findIndex((ci) => (ci.product.id || "") === id && JSON.stringify(ci.options || {}) === sig)
    if (idx >= 0) next[idx] = { ...next[idx], qty: next[idx].qty + qty }
    else next.push({ product, qty, options })
    save(next)
    mutate(next, false)
  }

  const setQtyAt = (index: number, q: number) => {
    const next = [...items]
    if (next[index]) next[index] = { ...next[index], qty: Math.max(1, q) }
    save(next)
    mutate(next, false)
  }
  const updateOptionsAt = (index: number, options: Options) => {
    const next = [...items]
    if (next[index]) next[index] = { ...next[index], options }
    save(next)
    mutate(next, false)
  }
  const removeAt = (index: number) => {
    const next = items.filter((_, i) => i !== index)
    save(next)
    mutate(next, false)
  }

  const setQty = (id: string, q: number) => {
    const idx = items.findIndex((ci) => (ci.product.id || "") === id)
    setQtyAt(idx, q)
  }
  const removeItem = (id: string) => {
    const idx = items.findIndex((ci) => (ci.product.id || "") === id)
    if (idx >= 0) removeAt(idx)
  }

  const clear = () => {
    const next = [] as CartState
    save(next)
    mutate(next, false)
  }

  const count = items.reduce((n, ci) => n + ci.qty, 0)
  const subtotal = items.reduce((sum, ci) => sum + computeItemPrice(ci.product, ci.options) * ci.qty, 0)

  return { items, addItem, setQty, removeItem, clear, count, subtotal, setQtyAt, updateOptionsAt, removeAt }
}

export function buildWhatsappLink(items: CartItem[]) {
  const phone = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "628116100033").replace(/[^\d]/g, "")
  const lines = items.map((i, idx) => {
    const price = computeItemPrice(i.product, i.options) * i.qty
    const opt = i.options
      ? ` [cup: ${i.options.cup.toUpperCase()}, ice: ${i.options.ice}, sugar: ${i.options.sugar}, topping: ${
          i.options.toppings?.join("+") || "-"
        }]`
      : ""
    return `${idx + 1}. ${i.product.name}${opt} x${i.qty} - Rp ${price.toLocaleString("id-ID")}`
  })
  const total = items.reduce((s, i) => s + computeItemPrice(i.product, i.options) * i.qty, 0)
  const msg = `Halo Hanstreet Cafe,%0A%0A*Pesanan Saya*:%0A${lines.join("%0A")}%0A%0ATotal: Rp ${total.toLocaleString(
    "id-ID",
  )}%0A%0ATerima kasih!`
  return `https://wa.me/${phone}?text=${msg}`
}
