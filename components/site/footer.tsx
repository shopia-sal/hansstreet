import Link from "next/link"
import { Instagram, Facebook, TicketIcon as Tiktok } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full border-t bg-brand-gradient text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-3">
        <div className="space-y-2">
          <div className="text-lg font-bold">Hans Street Cafe</div>
          <p className="text-sm opacity-90">Menyajikan minuman premium dengan pelayanan cepat dan ramah.</p>
        </div>

        <div>
          <h4 className="mb-3 font-semibold">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link className="hover:underline" href="/home">
                Home
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/menu">
                Produk
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/about">
                Tentang Kami
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold">Ikuti Kami</h4>
          <div className="flex items-center gap-3">
            <Link
              href="https://instagram.com"
              target="_blank"
              aria-label="Instagram"
              className="p-2 rounded-full bg-brand-gradient text-white shadow-soft hover:opacity-90"
            >
              <Instagram className="h-4 w-4" />
            </Link>
            <Link
              href="https://tiktok.com"
              target="_blank"
              aria-label="TikTok"
              className="p-2 rounded-full bg-brand-gradient text-white shadow-soft hover:opacity-90"
            >
              <Tiktok className="h-4 w-4" />
            </Link>
            <Link
              href="https://facebook.com"
              target="_blank"
              aria-label="Facebook"
              className="p-2 rounded-full bg-brand-gradient text-white shadow-soft hover:opacity-90"
            >
              <Facebook className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t/30 border-t py-4 text-center text-xs opacity-90">
        © {new Date().getFullYear()} Hanstreet Cafe. All rights reserved.
      </div>
    </footer>
  )
}
