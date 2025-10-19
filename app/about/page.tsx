"use client"

import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { Coffee, Compass, BadgeCheck, Heart } from "lucide-react"

export default function AboutPage() {
  const timeline = [
    {
      title: "Awal Perjalanan Hanstreet",
      desc: "Hans Street lahir dari semangat sederhana untuk menyajikan minuman terbaik. Berawal dari kedai kecil di pinggir jalan, Hans Street tumbuh menjadi tempat singgah bagi siapa pun yang ingin beristirahat sejenak dari padatnya hari — sebuah rumah kecil yang menawarkan rasa nyaman dalam setiap gelasnya.",
    },
    {
      title: "Filosofi Kami",
      desc: "Kualitas adalah prioritas utama. Kami percaya bahwa setiap minuman bukan sekadar racikan rasa, tapi pengalaman yang autentik. Dari bahan hingga penyajian, kami menjaga konsistensi agar setiap tegukan selalu menghadirkan kehangatan yang sama.",
    },
    {
      title: "Komitmen Kualitas",
      desc: "Kami hanya menggunakan bahan-bahan pilihan, premium dan proses yang terstandar untuk memastikan setiap produk memiliki cita rasa terbaik.Hans Street berkomitmen menghadirkan minuman yang bukan hanya nikmat, tapi juga membawa ketenangan dan kebahagiaan bagi setiap pelanggan.",
    },
  ]

  const values = [
    { icon: Coffee, title: "Kualitas Premium", desc: "Bahan terbaik untuk rasa terbaik." },
    { icon: Compass, title: "Kepuasan Pelanggan", desc: "Mendengar dan memahami kebutuhan Anda." },
    { icon: BadgeCheck, title: "Keunggulan", desc: "Memberi yang terbaik di setiap aspek." },
    { icon: Heart, title: "Passion", desc: "Dibuat dengan cinta dan dedikasi." },
  ]

  return (
    <div className="min-h-dvh flex flex-col font-['Inria_Serif'] text-white">
      <Navbar />
      <main
        style={{
          background: "linear-gradient(to bottom, #FFE32F, #FF0000, #FFE32F)",
        }}
      >
        <section className="mx-auto max-w-6xl px-4 py-12 md:py-16 text-center">
          {/* ===== HEADER ===== */}
          <header className="space-y-3">
            <p
              className="mt-[60px] italic text-[#CECECE]"
              style={{ textShadow: "1px 1px 3px rgba(0,0,0,0.6)" }}
            >
              Cerita Kami
            </p>
            <h1
              className="text-4xl md:text-5xl font-extrabold"
              style={{
                textShadow: "3px 3px 6px rgba(0,0,0,0.7)",
              }}
            >
              <span className="text-white">Tentang</span>{" "}
              <span className="text-[#FFC041]">Hanstreet</span>
            </h1>
            <p
              className="mx-auto max-w-2xl italic text-[#CECECE]"
              style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.6)" }}
            >
              Perjalanan kami dalam menghadirkan pengalaman minuman terbaik untuk Anda.
            </p>
          </header>

          {/* ===== TIMELINE ===== */}
          <div className="mt-12 relative">
            <div className="absolute left-5 top-0 bottom-0 w-1 rounded bg-[#FFC041]" aria-hidden />
            <div className="space-y-8 text-left pl-12">
              {timeline.map((t, i) => (
                <div
                  key={t.title}
                  className="relative bg-white/10 p-6 rounded-2xl shadow-lg backdrop-blur-sm border border-white/20"
                >
                  <div className="absolute -left-8 top-6 w-5 h-5 rounded-full bg-[#FF320A] border-4 border-white shadow-md" />
                  <h3 className="text-[#FFD82C] font-bold text-lg drop-shadow">
                    {t.title}
                  </h3>
                  <p className="mt-2 italic text-black">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ===== VALUES ===== */}
<section className="mt-12">
  <h2 className="text-3xl font-extrabold">
    <span className="text-brand-yellow">Nilai-Nilai</span>{" "}
    <span className="text-brand-yellow">kami</span>
  </h2>
  <p className="opacity-80">
    Prinsip yang memandu setiap langkah kami dalam melayani Anda
  </p>

  <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
    {values.map((v) => (
      <div
        key={v.title}
        className="card-rounded bg-white/5 p-6 shadow-soft backdrop-blur text-left"
      >
        <div className="feature-icon mb-3 flex justify-end">
          <v.icon className="h-5 w-5" />
        </div>
        <h4 className="font-semibold text-black">{v.title}</h4>
        <p className="mt-2 text-sm text-black opacity-90">{v.desc}</p>
      </div>
    ))}
  </div>
</section>

        </section>
      </main>
      <Footer />
    </div>
  )
}
