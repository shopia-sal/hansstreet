"use client"

import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { useCart } from "@/lib/cart"
import { products } from "@/lib/products"
import { ShoppingCart } from "lucide-react"

export function ProductCard({
  name,
  price,
  imgAlt,
  slug,
  imageSrc = "/iced-drink-in-cafe.jpg",
}: {
  name: string
  price: string
  imgAlt?: string
  slug?: string
  imageSrc?: string
}) {
  const { addItem } = useCart()

  const onAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    const productId = slug || name.toLowerCase().replace(/\s+/g, "-")
    const fullProduct = products[productId] || {
      id: productId,
      name,
      price,
      imageSrc,
      description: "",
      ingredients: [],
      priceIdr: undefined,
    }
    addItem(fullProduct, 1)
  }

  const cardInner = (
    <Card className="relative bg-white/90 backdrop-blur shadow-soft hover:-translate-y-0.5 transition rounded-2xl h-full flex flex-col">
      {/* Tombol keranjang */}
      <button
        aria-label="Tambah ke keranjang"
        onClick={onAdd}
        className="absolute right-3 top-3 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white text-brand-red ring-2 ring-brand-yellow/80 ring-offset-2 ring-offset-white/90 shadow-soft hover:scale-110 transition-transform"
        title="Tambah ke keranjang"
      >
        <ShoppingCart size={22} strokeWidth={2.25} />
      </button>

      {/* Isi kartu */}
      <CardContent className="flex flex-col justify-between p-3 sm:p-4 flex-1">
        <div>
          <div className="overflow-hidden rounded-lg mb-3">
            <Image
              src={imageSrc || "/placeholder.svg"}
              alt={imgAlt || name}
              width={360}
              height={240}
              className="h-48 w-full object-cover transition-transform hover:scale-105"
            />
          </div>
          <h3 className="text-sm sm:text-base font-semibold text-balance line-clamp-2 min-h-[2.5rem]">
            {name}
          </h3>
        </div>

        <p className="text-sm sm:text-base font-semibold text-brand-red mt-2">{price}</p>
      </CardContent>
    </Card>
  )

  return slug ? (
    <Link href={`/products/${slug}`} aria-label={`Lihat ${name}`} className="h-full">
      {cardInner}
    </Link>
  ) : (
    cardInner
  )
}
