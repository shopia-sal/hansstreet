"use client"

import { Minus, Plus } from "lucide-react"
import { useState } from "react"

export function QuantityPicker({
  value = 1,
  min = 1,
  onChange,
}: {
  value?: number
  min?: number
  onChange?: (v: number) => void
}) {
  const [qty, setQty] = useState(value)
  const set = (v: number) => {
    const nv = Math.max(min, v)
    setQty(nv)
    onChange?.(nv)
  }
  return (
    <div className="flex items-center gap-3">
      <button type="button" aria-label="Kurangi" onClick={() => set(qty - 1)} className="btn-icon">
        <Minus size={18} />
      </button>
      <span className="text-lg font-semibold">{qty}</span>
      <button type="button" aria-label="Tambah" onClick={() => set(qty + 1)} className="btn-icon">
        <Plus size={18} />
      </button>
    </div>
  )
}
