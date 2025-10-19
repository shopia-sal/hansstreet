import Link from "next/link"
import { Instagram, Facebook, TicketIcon as Tiktok } from "lucide-react"

export default function LandingPage() {
  return (
    <main
      className="relative isolate min-h-dvh flex items-center justify-center px-4 py-16 text-center"
      style={{
        backgroundImage:
          "linear-gradient(135deg, color-mix(in oklab, var(--neutral-950) 65%, transparent), color-mix(in oklab, black 65%, transparent)), url('/images/hero-awal.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="mx-auto max-w-4xl space-y-8">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-tight">
          <span className="text-gradient">Selamat Datang di Hanstreet Cafe</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
          Nikmati berbagai minuman premium dengan cita rasa istimewa dalam suasana yang nyaman dan modern
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Link href="/home" aria-label="Home" className="btn-outline-brand text-sm sm:text-base w-full sm:w-auto">
            Home
          </Link>
          <Link href="/menu" aria-label="Produk" className="btn-outline-brand text-sm sm:text-base w-full sm:w-auto">
            Produk
          </Link>
          <Link
            href="/about"
            aria-label="Tentang Kami"
            className="btn-outline-brand text-sm sm:text-base w-full sm:w-auto"
          >
            Tentang Kami
          </Link>
          <Link
            href="/contact"
            aria-label="Contact Us"
            className="btn-outline-brand text-sm sm:text-base w-full sm:w-auto"
          >
            Contact Us
          </Link>
        </div>
        <div className="mt-10 flex items-center justify-center gap-6">
          <Link href="https://instagram.com" target="_blank" aria-label="Instagram" className="btn-social">
            <Instagram className="h-5 w-5" />
          </Link>
          <Link href="https://tiktok.com" target="_blank" aria-label="TikTok" className="btn-social">
            <Tiktok className="h-5 w-5" />
          </Link>
          <Link href="https://facebook.com" target="_blank" aria-label="Facebook" className="btn-social">
            <Facebook className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </main>
  )
}
