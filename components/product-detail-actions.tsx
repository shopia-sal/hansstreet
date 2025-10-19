"use client"

import { useState, useMemo } from "react"
import { ShoppingCart } from "lucide-react"
import { QuantityPicker } from "./quantity-picker"
import type { Product } from "@/lib/products"
import { useCart, buildWhatsappLink } from "@/lib/cart"

export default function ProductDetailActions({ product }: { product: Product }) {
  const [qty, setQty] = useState(1)
  const { addItem } = useCart()

  const waHref = useMemo(() => buildWhatsappLink([{ product, qty }]), [product, qty])

  return (
    <div className="flex items-center gap-4 mt-6">
      <QuantityPicker value={qty} onChange={setQty} />
      <button className="btn-brand flex items-center gap-2" onClick={() => addItem(product, qty)}>
        <ShoppingCart size={18} /> Tambah ke Keranjang
      </button>
      <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-grad">
        Pesan via WhatsApp
      </a>
    </div>
  )
}
