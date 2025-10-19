"use client"

import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactPage() {
  const contacts = [
    { icon: MapPin, title: "Lokasi", text: "Jl. Hanstreet No. 123, Jakarta" },
    { icon: Phone, title: "Telepon", text: "+62 812-3456-7890" },
    { icon: Mail, title: "Email", text: "info@hanstreetcafe.com" },
    { icon: Clock, title: "Jam Operasional", text: "Senin - Minggu: 09.00 - 21.00" },
  ]

  return (
    <div className="min-h-dvh flex flex-col font-['Inria_Serif'] text-white">
      <Navbar />
      <main
        style={{
          background: "linear-gradient(to bottom, #FFE32F, #FF0000, #FFE32F)",
        }}
      >
        <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          {/* ===== HEADER ===== */}
          <header className="text-center space-y-3">
            <h1
              className=" mt-[60px] text-4xl md:text-5xl font-extrabold"
              style={{ textShadow: "3px 3px 6px rgba(0,0,0,0.6)" }}
            >
              <span className="text-white">Hubungi</span>{" "}
              <span className="text-[#FFC041]">Kami</span>
            </h1>
            <p
              className="mx-auto max-w-2xl italic text-[#CECECE]"
              style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.6)" }}
            >
              Kami siap melayani Anda. Jangan ragu untuk menghubungi kami!
            </p>
          </header>

          {/* ===== CONTACT CONTENT ===== */}
          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
            {/* LEFT: CONTACT INFO */}
            <div className="space-y-6">
              {contacts.map((b) => (
                <div
                  key={b.title}
                  className="flex items-start gap-4 bg-white/10 p-5 rounded-2xl shadow-lg backdrop-blur-sm border border-white/20 hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className="p-3 bg-[#FF320A]/80 rounded-xl shadow-md border border-white/20">
                    <b.icon className="h-6 w-6 text-[#FFD82C]" />
                  </div>
                  <div>
                    <h3 className="text-[#FFC041] font-bold text-lg drop-shadow">{b.title}</h3>
                    <p className="italic text-[#CECECE]">{b.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT: CONTACT FORM */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-4 bg-white/10 p-8 rounded-2xl shadow-lg backdrop-blur-sm border border-white/20"
            >
              <h2
                className="text-2xl font-extrabold mb-2 text-center"
                style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
              >
                <span className="text-[#FFC041]">Kirim</span>{" "}
                <span className="text-[#FFC041]">Pesan</span>
              </h2>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#FFD82C]">Nama Lengkap</label>
                <Input
                  className="bg-white/90 text-black rounded-xl focus:ring-2 focus:ring-[#FFC041] placeholder:text-gray-500"
                  placeholder="Masukkan nama Anda"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#FFD82C]">Email</label>
                <Input
                  type="email"
                  className="bg-white/90 text-black rounded-xl focus:ring-2 focus:ring-[#FFC041] placeholder:text-gray-500"
                  placeholder="email@contoh.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#FFD82C]">Pesan</label>
                <Textarea
                  className="bg-white/90 text-black rounded-xl focus:ring-2 focus:ring-[#FFC041] placeholder:text-gray-500"
                  placeholder="Tulis pesan Anda..."
                />
              </div>

              <Button
                className="w-full rounded-xl bg-[#FF320A] text-white font-bold shadow-md border-2 border-[#FFC041] hover:bg-[#FF4C1C] hover:scale-[1.03] transition-transform duration-300"
              >
                Kirim Pesan
              </Button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
