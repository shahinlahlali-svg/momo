"use client"

import { Fish, Utensils, ShoppingBag, MapPin, Phone } from "lucide-react"

const FLYER_IMG = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/api-attachments/EGt8zEDTuTdb1IQsHS3Tw-DrXdMWd0Mr3usUBTY7UGYyS3JCBX8M.png"

export default function Hero() {
  const handleMenuClick = () => {
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="accueil" className="pt-24 bg-white" aria-label="Accueil Le Cap de l'Eau">

      {/* ── HERO BANNER — fond blanc avec grande photo + bloc bleu marine ── */}
      <div className="relative w-full overflow-hidden">

        {/* Full-width hero image — plateau fruits de mer */}
        <div className="relative w-full h-[55vh] min-h-[380px]">
          <img
            src={FLYER_IMG}
            alt="Grand plateau royal de fruits de mer frais — crevettes, langoustines, poissons et crustacés du Cap de l'Eau"
            className="w-full h-full object-cover"
            style={{ objectPosition: "50% 12%" }}
          />
          {/* Dark overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a3a6b]/80 via-[#1a3a6b]/30 to-transparent" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a3a6b]/60 via-transparent to-transparent" aria-hidden="true" />

          {/* Overlay text on image */}
          <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-16 max-w-3xl">
            <span className="text-[#c9a84c] text-xs font-bold uppercase tracking-[0.3em] mb-3">
              Restaurant de Poissons & Fruits de Mer — Sevran
            </span>
            <h1
              className="text-white font-black leading-none mb-4 text-balance"
              style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2.8rem, 7vw, 5rem)", fontStyle: "italic" }}
            >
              Le Cap<br />
              <span className="text-white/90 font-bold">de l'Eau</span>
            </h1>
            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-6 max-w-md font-semibold">
              Choisissez vos poissons et crustacés frais, cuisinés à la plancha ou en friture.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleMenuClick}
                className="bg-[#c9a84c] hover:bg-[#b8933e] text-white font-black px-7 py-3 rounded-lg uppercase tracking-wide text-sm transition-colors duration-200"
              >
                Voir le menu
              </button>
              <a
                href="tel:0143831027"
                className="flex items-center gap-2 border-2 border-white/60 text-white hover:bg-white/15 font-bold px-6 py-3 rounded-lg text-sm transition-colors duration-200"
              >
                <Phone size={14} />
                01 43 83 10 27
              </a>
            </div>
          </div>
        </div>

        {/* ── CONCEPT STRIP — bleu marine, prix 29,90€ ── */}
        <div className="bg-[#1a3a6b] py-6 px-6 md:px-16">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

            {/* 3 étapes */}
            <div className="flex flex-col sm:flex-row gap-6 text-white">
              {[
                { icon: Fish, label: "Choisissez vos poissons et crustacés" },
                { icon: Utensils, label: "Sélectionnez votre mode de cuisson" },
                { icon: ShoppingBag, label: "Sur place ou à emporter — servis avec soins" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/15 border border-[#c9a84c]/50 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-[#c9a84c]" aria-hidden="true" />
                  </div>
                  <span className="text-white/85 text-xs font-bold uppercase tracking-wide max-w-[140px] leading-tight">{label}</span>
                </div>
              ))}
            </div>

            {/* Prix badge */}
            <div className="bg-white rounded-2xl px-8 py-4 text-center shrink-0 shadow-lg">
              <p className="text-[#1a3a6b] text-xs font-black uppercase tracking-widest mb-1">Nouveau Concept</p>
              <p className="text-[#c0392b] font-black leading-none" style={{ fontSize: "2.5rem", fontFamily: "Arial Black, sans-serif" }}>
                29,90€<span className="text-[#1a3a6b] text-xl">/1KG</span>
              </p>
              <p className="text-[#1a3a6b] text-xs font-bold mt-1 uppercase">Plancha ou Friture</p>
              <div className="flex gap-2 justify-center mt-3">
                <span className="bg-[#1a3a6b] text-white text-xs font-black px-3 py-1 rounded uppercase">Sur place</span>
                <span className="border-2 border-[#1a3a6b] text-[#1a3a6b] text-xs font-black px-3 py-1 rounded uppercase">À emporter</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── ADDRESS BAR ── */}
        <div className="bg-white border-b-2 border-[#1a3a6b]/10 py-3 px-6 md:px-16">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2 text-[#1a3a6b] font-bold">
              <MapPin size={16} className="text-[#c0392b]" aria-hidden="true" />
              <span>2 Rue Dora Bruder, 93270 Sevran — Parking ALDI jusqu'à minuit</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="tel:0143831027" className="flex items-center gap-1 text-[#1a3a6b] font-bold hover:text-[#c0392b] transition-colors">
                <Phone size={14} />
                01 43 83 10 27
              </a>
              <a href="https://www.instagram.com/lecapdeleau_?igsh=bXg0NnNqcmwwcWk5" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[#1a3a6b] font-bold hover:text-[#c0392b] transition-colors text-xs">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                lecapdeleau_
              </a>
              <a href="https://www.tiktok.com/@lecapdeleausevran" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[#1a3a6b] font-bold hover:text-[#c0392b] transition-colors text-xs">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.17 8.17 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z"/></svg>
                lecapdeleausevran
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
