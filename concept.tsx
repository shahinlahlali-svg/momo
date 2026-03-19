import { Flame, ShoppingBag } from "lucide-react"

const FLYER_IMG = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/api-attachments/EGt8zEDTuTdb1IQsHS3Tw-DrXdMWd0Mr3usUBTY7UGYyS3JCBX8M.png"

export default function Concept() {
  return (
    <section id="concept" className="py-16 bg-[#f4f6fa]" aria-labelledby="concept-heading">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Section title */}
        <div className="text-center mb-12">
          <h2
            id="concept-heading"
            className="text-[#1a3a6b] font-black uppercase tracking-wider text-balance"
            style={{ fontFamily: "Arial Black, 'Arial', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}
          >
            Nouveau Concept
          </h2>
          <div className="w-16 h-1 bg-[#c0392b] mx-auto mt-3 rounded" aria-hidden="true" />
        </div>

        {/* Main 2-col block */}
        <div className="grid lg:grid-cols-2 gap-6 items-stretch mb-8">

          {/* Left: photo plateau fruits de mer */}
          <div className="rounded-2xl overflow-hidden shadow-lg min-h-80">
            <img
              src={FLYER_IMG}
              alt="Plateau de fruits de mer et crustacés frais présentés sur étal au Cap de l'Eau"
              className="w-full h-full object-cover"
              style={{ objectPosition: "50% 12%", minHeight: "320px" }}
            />
          </div>

          {/* Right: concept details — fond bleu marine comme le flyer */}
          <div className="bg-[#1a3a6b] rounded-2xl p-8 md:p-10 flex flex-col justify-between text-white">
            <div>
              {/* Price headline */}
              <div className="mb-6">
                <p
                  className="text-[#c0392b] font-black leading-none"
                  style={{ fontFamily: "Arial Black, sans-serif", fontSize: "4rem" }}
                >
                  29,90€
                </p>
                <p className="text-white font-black text-2xl uppercase tracking-wide">/ 1KG</p>
              </div>

              <p className="text-white font-black uppercase text-sm tracking-widest mb-2">
                Faite votre choix sur notre étal
              </p>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                Un prix unique avec une cuisson à la plancha ou en friture. Choisissez parmi nos
                poissons et crustacés frais du jour — pêchés chaque matin sur la côte méditerranéenne.
              </p>

              {/* Mode buttons */}
              <div className="flex gap-3 flex-wrap mb-6">
                <span className="flex items-center gap-2 bg-white text-[#1a3a6b] font-black px-5 py-2.5 rounded-lg text-sm uppercase tracking-wide">
                  <Flame size={14} aria-hidden="true" />
                  Sur Place
                </span>
                <span className="flex items-center gap-2 border-2 border-white/60 text-white font-bold px-5 py-2.5 rounded-lg text-sm uppercase tracking-wide">
                  <ShoppingBag size={14} aria-hidden="true" />
                  À Emporter
                </span>
              </div>
            </div>

            {/* Address reminder */}
            <div className="border-t border-white/20 pt-5">
              <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-1">Adresse</p>
              <p className="text-white font-bold text-sm">2 Rue Dora Bruder, 93270 Sevran (Sur place)</p>
              <p className="text-[#c9a84c] text-xs mt-1 font-semibold">Parking ALDI disponible jusqu'à minuit</p>
            </div>
          </div>
        </div>

        {/* Photo gallery — 4 vignettes cropped from flyer */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-xl overflow-hidden aspect-square shadow">
            <img
              src={FLYER_IMG}
              alt="Crevettes et fruits de mer frits dorés et croustillants"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              style={{ objectPosition: "10% 55%" }}
            />
          </div>
          <div className="rounded-xl overflow-hidden aspect-square shadow">
            <img
              src={FLYER_IMG}
              alt="Moules et calamars frais préparés au restaurant"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              style={{ objectPosition: "38% 57%" }}
            />
          </div>
          <div className="rounded-xl overflow-hidden aspect-square shadow">
            <img
              src={FLYER_IMG}
              alt="Tagine de poisson marocain aux épices"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              style={{ objectPosition: "80% 70%" }}
            />
          </div>
          <div className="rounded-xl overflow-hidden aspect-square shadow">
            <img
              src={FLYER_IMG}
              alt="Plateau de langoustines et poissons entiers frais"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              style={{ objectPosition: "68% 10%" }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
