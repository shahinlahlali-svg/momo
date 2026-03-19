import { Phone, MapPin, Clock, Car } from "lucide-react"
import { CapDeLeauLogo } from "@/components/navbar"

const FLYER_IMG = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/api-attachments/EGt8zEDTuTdb1IQsHS3Tw-DrXdMWd0Mr3usUBTY7UGYyS3JCBX8M.png"

export default function AboutContact() {
  return (
    <>
      {/* ── À PROPOS ── */}
      <section id="a-propos" className="py-16 bg-[#1a3a6b] text-white" aria-labelledby="about-heading">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Text */}
            <div>
              <span className="text-[#c9a84c] text-xs font-black uppercase tracking-[0.3em] mb-3 block">Notre histoire</span>
              <h2
                id="about-heading"
                className="font-black uppercase text-balance mb-6 leading-tight"
                style={{ fontFamily: "Arial Black, sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
              >
                Bienvenue au Cap de l'Eau
              </h2>
              <div className="w-12 h-1 bg-[#c0392b] mb-6 rounded" aria-hidden="true" />
              <div className="space-y-4 text-white/75 text-sm leading-relaxed font-semibold">
                <p>
                  Cap de l'Eau est un petit village de pêcheurs situé sur la côte méditerranéenne du Maroc,
                  réputé pour son calme et ses eaux cristallines. Depuis des générations, ses habitants vivent
                  de la mer, pêchant chaque jour les fruits de mer et poissons les plus frais.
                </p>
                <p>
                  Ce coin côtier est un carrefour de cultures où les traditions berbères se mêlent aux
                  influences méditerranéennes. Aujourd'hui, Cap de l'Eau reste un lieu où la vie tourne
                  autour de la mer, et notre cuisine reflète cet héritage, en apportant à votre table
                  les saveurs authentiques de la côte marocaine.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={FLYER_IMG}
                alt="Plateau de fruits de mer frais du restaurant Le Cap de l'Eau avec crevettes et poissons"
                className="w-full h-80 object-cover"
                style={{ objectPosition: "50% 50%" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a3a6b]/60 to-transparent" aria-hidden="true" />
              {/* Floating badge */}
              <div className="absolute bottom-4 right-4 bg-white rounded-xl px-5 py-3 text-center shadow-lg">
                <p className="text-[#c0392b] font-black text-2xl" style={{ fontFamily: "Arial Black, sans-serif" }}>100%</p>
                <p className="text-[#1a3a6b] text-xs font-bold uppercase">Produits frais du jour</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-16 bg-[#f4f6fa]" aria-labelledby="contact-heading">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2
              id="contact-heading"
              className="text-[#1a3a6b] font-black uppercase tracking-wider text-balance"
              style={{ fontFamily: "Arial Black, sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}
            >
              Venez nous rendre visite
            </h2>
            <div className="w-16 h-1 bg-[#c0392b] mx-auto mt-3 rounded" aria-hidden="true" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Adresse */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border-2 border-[#1a3a6b]/10 flex flex-col gap-5">
              <div className="w-12 h-12 bg-[#1a3a6b]/10 rounded-xl flex items-center justify-center">
                <MapPin size={22} className="text-[#c0392b]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-[#1a3a6b] font-black uppercase text-base mb-2" style={{ fontFamily: "Arial Black, sans-serif" }}>Adresse</h3>
                <address className="text-gray-600 text-sm leading-relaxed not-italic font-semibold">
                  2 Rue Dora Bruder<br />
                  93270 Sevran<br />
                  (Sur place)
                </address>
              </div>
              <div className="flex items-start gap-2 bg-[#f4f6fa] rounded-xl p-3 mt-auto border border-[#1a3a6b]/10">
                <Car size={14} className="text-[#1a3a6b] mt-0.5 shrink-0" aria-hidden="true" />
                <p className="text-gray-500 text-xs font-semibold">Parking ALDI disponible jusqu'à minuit</p>
              </div>
            </div>

            {/* Téléphone + réseaux */}
            <div className="bg-[#1a3a6b] rounded-2xl p-8 shadow-sm text-white flex flex-col gap-6">
              <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center">
                <Phone size={22} className="text-[#c9a84c]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-black uppercase text-base mb-3" style={{ fontFamily: "Arial Black, sans-serif" }}>Nous contacter</h3>
                <a
                  href="tel:0143831027"
                  className="font-black text-3xl hover:text-[#c9a84c] transition-colors block mb-2"
                  style={{ fontFamily: "Arial Black, sans-serif" }}
                  aria-label="Appeler le 01 43 83 10 27"
                >
                  01 43 83 10 27
                </a>
                <p className="text-white/60 text-xs font-semibold">Pour toute question ou réservation</p>
              </div>
              <div className="flex flex-col gap-2 mt-auto">
                <a href="https://www.instagram.com/lecapdeleau_?igsh=bXg0NnNqcmwwcWk5" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors uppercase tracking-wide"
                  aria-label="Instagram @lecapdeleau_"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  @lecapdeleau_
                </a>
                <a href="https://www.tiktok.com/@lecapdeleausevran?_r=1&_t=ZS-94c8E2SopBh" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors uppercase tracking-wide"
                  aria-label="TikTok @lecapdeleausevran"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.17 8.17 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z"/></svg>
                  @lecapdeleausevran
                </a>
              </div>
            </div>

            {/* Horaires */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border-2 border-[#1a3a6b]/10 flex flex-col gap-5">
              <div className="w-12 h-12 bg-[#1a3a6b]/10 rounded-xl flex items-center justify-center">
                <Clock size={22} className="text-[#1a3a6b]" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h3 className="text-[#1a3a6b] font-black uppercase text-base mb-4" style={{ fontFamily: "Arial Black, sans-serif" }}>Horaires</h3>
                <dl className="space-y-3">
                  {[
                    { day: "Lundi", hours: "12h00 – 23h00" },
                    { day: "Mardi", hours: "12h00 – 23h00" },
                    { day: "Mercredi", hours: "12h00 – 23h00" },
                    { day: "Jeudi", hours: "12h00 – 23h00" },
                    { day: "Vendredi", hours: "14h30 – 23h30" },
                    { day: "Samedi", hours: "12h00 – 23h30" },
                    { day: "Dimanche", hours: "12h00 – 23h30" },
                  ].map(({ day, hours }) => (
                    <div key={day} className="flex justify-between items-center border-b border-gray-100 pb-2 last:border-0">
                      <dt className="text-gray-500 text-xs font-semibold">{day}</dt>
                      <dd className="text-[#1a3a6b] font-black text-sm" style={{ fontFamily: "Arial Black, sans-serif" }}>{hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="bg-[#c0392b]/10 rounded-xl p-3 border border-[#c0392b]/20">
                <p className="text-[#c0392b] text-xs font-black uppercase">
                  Couscous uniquement le vendredi
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#1a3a6b] text-white py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <CapDeLeauLogo size={60} />
            <div>
              <span className="block font-black text-sm uppercase tracking-wide" style={{ fontFamily: "Arial Black, sans-serif" }}>Le Cap de l'Eau</span>
              <span className="block text-[#c9a84c] text-xs font-bold uppercase tracking-wider">Restaurant Poissons & Fruits de Mer</span>
            </div>
          </div>
          <p className="text-white/50 text-xs text-center font-semibold">
            2 Rue Dora Bruder, 93270 Sevran — 01 43 83 10 27
          </p>
          <p className="text-white/40 text-xs font-semibold">
            &copy; {new Date().getFullYear()} Le Cap de l'Eau
          </p>
        </div>
      </footer>
    </>
  )
}
