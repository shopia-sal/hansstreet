"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ShoppingCart, Home, Package, Star, Phone, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useCart } from "@/lib/cart"
import { useState } from "react"

const navItems = [
  { href: "/home", label: "Home" },
  { href: "/menu", label: "Produk" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  const pathname = usePathname()
  const { count } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <header className="w-full fixed top-6 left-0 z-50 flex justify-center">
      <nav
        className="relative flex w-[95%] max-w-6xl items-center justify-between px-6 py-3 md:py-4
        bg-red-700 text-white rounded-full shadow-[0_6px_15px_rgba(0,0,0,0.25)] border border-red-800/40"
      >
        {/* === LOGO + BRAND === */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg md:text-xl">
          <div className="w-10 h-10 rounded-full overflow-hidden shadow-md bg-white flex items-center justify-center">
  <img
    src="images/logo.jpg" // ganti dengan URL logomu
    alt="Hans Street Logo"
    className="w-full h-full object-cover"
  />
</div>

<h1
  style={{
    fontFamily: "'Inria Serif', serif",
    fontWeight: 450,
    fontSize: "28px",
    background: "linear-gradient(to right, #FD9002, #FDFD40)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    WebkitTextStroke: "0.5px #FFFFFF",
  }}
>
  Hans Street
</h1>



        </Link>

        {/* === NAV DESKTOP === */}
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => {
            const active = pathname?.startsWith(item.href)
            const Icon =
              item.label === "Home"
                ? Home
                : item.label === "Produk"
                ? Package
                : item.label === "About"
                ? Star
                : Phone
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  className={cn(
                    "flex items-center gap-1 rounded-full bg-white/10 text-white px-4 py-2 text-sm hover:bg-white/20 transition-all shadow-md",
                    active && "ring-2 ring-white/40"
                  )}
                >
                  <Icon className="h-4 w-4 text-[#FFD82C]" /> {/* warna ikon */}
                  {item.label}
                </Button>
              </Link>
            )
          })}
          <Link href="/cart" aria-label="Cart">
            <Button className="relative rounded-full bg-white/10 text-white hover:bg-white/20 p-2 shadow-md">
              <ShoppingCart className="h-5 w-5 text-[#FFD82C]" /> {/* warna ikon */}
              {count > 0 && (
                <span className="absolute -top-1 -right-1 rounded-full bg-black/80 text-white text-[10px] px-1.5 py-0.5">
                  {count}
                </span>
              )}
            </Button>
          </Link>
        </div>

        {/* === NAV MOBILE TOGGLE === */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="rounded-full bg-white/20 text-white hover:bg-white/30 p-2 transition-all shadow-md"
          >
            {open ? <X className="h-5 w-5 text-[#FFD82C]" /> : <Menu className="h-5 w-5 text-[#FFD82C]" />} {/* warna ikon */}
          </button>
          <Link href="/cart" aria-label="Cart">
            <Button className="relative rounded-full bg-white/20 text-white hover:bg-white/30 p-2 shadow-md">
              <ShoppingCart className="h-4 w-4 text-[#FFD82C]" /> {/* warna ikon */}
              {count > 0 && (
                <span className="absolute -top-1 -right-1 rounded-full bg-black/80 text-white text-[10px] px-1.5 py-0.5">
                  {count}
                </span>
              )}
            </Button>
          </Link>
        </div>

        {/* === MOBILE DROPDOWN === */}
        {open && (
          <div className="absolute left-0 right-0 top-full mt-2 rounded-2xl bg-red-700 p-3 shadow-lg md:hidden">
            <div className="flex flex-col gap-2">
              {navItems.map(({ href, label }) => {
                const Icon =
                  label === "Home"
                    ? Home
                    : label === "Produk"
                    ? Package
                    : label === "About"
                    ? Star
                    : Phone
                return (
                  <Link key={href} href={href} onClick={() => setOpen(false)}>
                    <Button
                      className={cn(
                        "w-full flex items-center justify-center gap-2 rounded-full bg-white/10 text-white hover:bg-white/20 shadow-md",
                        pathname?.startsWith(href) && "ring-2 ring-white/40"
                      )}
                    >
                      <Icon className="h-4 w-4 text-[#FFD82C]" /> {/* warna ikon */}
                      {label}
                    </Button>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
