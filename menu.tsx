"use client"

import { useState } from "react"

const FLYER_IMG = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/api-attachments/EGt8zEDTuTdb1IQsHS3Tw-DrXdMWd0Mr3usUBTY7UGYyS3JCBX8M.png"

interface MenuItem {
  name: string
  price: string
}

interface MenuCategory {
  id: string
  title: string
  subtitle?: string
  items: MenuItem[]
  imagePosition?: string
  imageAlt?: string
}

const categories: MenuCategory[] = [
  {
    id: "entrees-froides",
    title: "Entrées Froides",
    imagePosition: "50% 10%",
    imageAlt: "Entrées froides du Cap de l'Eau",
    items: [
      { name: "Salade mixte", price: "10,50 €" },
      { name: "Salade marocaine", price: "6,00 €" },
      { name: "Salade russe", price: "7,00 €" },
      { name: "Salade thon", price: "7,00 €" },
      { name: "Salade poivrons (falafel)", price: "6,00 €" },
      { name: "Caviar d'aubergine (Zaâlouk)", price: "6,50 €" },
    ],
  },
  {
    id: "entrees-chaudes",
    title: "Entrées Chaudes",
    imagePosition: "12% 57%",
    imageAlt: "Fruits de mer chauds frits du Cap de l'Eau",
    items: [
      { name: "Dorade Pil Pil", price: "8,90 €" },
      { name: "Crevettes Pil Pil", price: "8,90 €" },
      { name: "Pastilla de fruits de mer", price: "9,50 €" },
      { name: "Moules à la vapeur / Sauce marinara", price: "10,50 €" },
      { name: "Aubergine frite", price: "7,00 €" },
      { name: "Lentilles aux crevettes", price: "8,50 €" },
      { name: "Soupe de poisson", price: "6,50 €" },
      { name: "Soupe pois cassés (Bissara)", price: "5,50 €" },
    ],
  },
  {
    id: "tagines",
    title: "Nos Tagines",
    imagePosition: "82% 72%",
    imageAlt: "Tagine de poisson marocain du Cap de l'Eau",
    items: [
      { name: "Tajine d'agneau aux pruneaux", price: "16,90 €" },
      { name: "Tajine de poulet au citron et olives", price: "14,90 €" },
      { name: "Tajine de boulettes de bœuf (Kefta)", price: "14,90 €" },
      { name: "Tajine de poisson", price: "14,90 €" },
      { name: "Regarmonte de poisson", price: "14,90 €" },
      { name: "Tajine de boulettes de sardine", price: "13,50 €" },
      { name: "Tajine de sardine farcie", price: "11,50 €" },
      { name: "Tajine végétarien", price: "10,50 €" },
    ],
  },
  {
    id: "couscous",
    title: "Couscous",
    subtitle: "Disponible les vendredis",
    imagePosition: "50% 58%",
    imageAlt: "Fruits de mer pour couscous du Cap de l'Eau",
    items: [
      { name: "Couscous au poulet", price: "11,90 €" },
      { name: "Couscous au bœuf", price: "13,50 €" },
      { name: "Couscous poisson", price: "12,50 €" },
    ],
  },
  {
    id: "paellas",
    title: "Paellas",
    subtitle: "Pour 2 personnes",
    imagePosition: "26% 57%",
    imageAlt: "Paella aux fruits de mer du Cap de l'Eau",
    items: [
      { name: "Paella aux fruits de mer", price: "18,90 €" },
      { name: "Paella noire avec aïoli", price: "18,90 €" },
      { name: "Paella végétarienne", price: "16,90 €" },
    ],
  },
  {
    id: "pates",
    title: "Nos Pâtes",
    imagePosition: "66% 10%",
    imageAlt: "Pâtes aux fruits de mer du Cap de l'Eau",
    items: [
      { name: "Pâtes aux fruits de mer", price: "13,50 €" },
      { name: "Pâtes aux crevettes", price: "13,50 €" },
      { name: "Pâtes au saumon", price: "13,50 €" },
      { name: "Pâtes végétariennes", price: "11,50 €" },
    ],
  },
]

const extras = [
  {
    id: "accompagnements",
    title: "Accompagnements",
    price: "3,50 €",
    items: ["Purée", "Frites", "Légumes", "Riz"],
  },
  {
    id: "desserts",
    title: "Desserts Maison",
    price: "4,90 €",
    items: ["Panna cotta aux fruits rouges", "Tiramisu classique", "Crème brûlée", "Fruits de saison"],
  },
  {
    id: "menu-enfant",
    title: "Menu Enfant",
    price: "6,50 €",
    items: ["Pâtes sauce tomate + Capri-Sun", "Nuggets avec frites + Capri-Sun", "Calamars avec frites + Capri-Sun"],
  },
  {
    id: "boissons",
    title: "Boissons",
    price: "2,00 €",
    items: ["Coca-Cola, Sprite, Fanta..."],
  },
]

export default function Menu() {
  const [activeTab, setActiveTab] = useState("entrees-froides")
  const active = categories.find((c) => c.id === activeTab)!

  return (
    <section id="menu" className="py-16 bg-white" aria-labelledby="menu-heading">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Header */}
        <div className="text-center mb-10">
          <h2
            id="menu-heading"
            className="text-[#1a3a6b] font-black uppercase tracking-wider text-balance"
            style={{ fontFamily: "Arial Black, 'Arial', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}
          >
            Notre Menu
          </h2>
          <div className="w-16 h-1 bg-[#c0392b] mx-auto mt-3 rounded" aria-hidden="true" />
          <p className="text-gray-500 mt-4 text-sm font-semibold">
            Saveurs authentiques de la côte méditerranéenne marocaine
          </p>
        </div>

        {/* Tab buttons */}
        <div className="flex flex-wrap gap-2 justify-center mb-10" role="tablist" aria-label="Catégories du menu">
          {categories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeTab === cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`text-sm font-black uppercase tracking-wide px-5 py-2.5 rounded-lg border-2 transition-all duration-200 focus:outline-none ${
                activeTab === cat.id
                  ? "bg-[#1a3a6b] text-white border-[#1a3a6b]"
                  : "bg-white text-[#1a3a6b] border-[#1a3a6b]/30 hover:border-[#1a3a6b]"
              }`}
              style={{ fontFamily: "Arial Black, sans-serif" }}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Active tab panel */}
        <div className="grid md:grid-cols-2 gap-8 items-start mb-14">
          {/* Photo */}
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src={FLYER_IMG}
              alt={active.imageAlt ?? active.title}
              className="w-full h-72 md:h-96 object-cover"
              style={{ objectPosition: active.imagePosition ?? "50% 50%" }}
            />
          </div>

          {/* Items list */}
          <div>
            {/* Category title */}
            <div className="mb-6">
              <h3
                className="text-[#c0392b] font-black uppercase tracking-wide"
                style={{ fontFamily: "Arial Black, sans-serif", fontSize: "1.6rem" }}
              >
                {active.title}
              </h3>
              {active.subtitle && (
                <p className="text-[#1a3a6b] text-xs font-black uppercase tracking-widest mt-1">
                  ({active.subtitle})
                </p>
              )}
              <div className="w-10 h-0.5 bg-[#c0392b] mt-2 rounded" aria-hidden="true" />
            </div>

            <ul className="space-y-0" aria-label={`Plats — ${active.title}`}>
              {active.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-4 py-3 border-b border-gray-100 last:border-0"
                >
                  <span className="text-gray-700 text-sm font-semibold leading-snug">{item.name}</span>
                  <span
                    className="text-[#1a3a6b] font-black text-base shrink-0 tabular-nums"
                    style={{ fontFamily: "Arial Black, sans-serif" }}
                  >
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Extras row ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {extras.map((cat) => (
            <div
              key={cat.id}
              className="bg-[#f4f6fa] border-2 border-[#1a3a6b]/10 rounded-2xl p-5"
            >
              <h3
                className="text-[#c0392b] font-black uppercase text-sm tracking-wide mb-1"
                style={{ fontFamily: "Arial Black, sans-serif" }}
              >
                {cat.title}
              </h3>
              <p
                className="text-[#1a3a6b] font-black text-xl mb-3"
                style={{ fontFamily: "Arial Black, sans-serif" }}
              >
                {cat.price}
              </p>
              <ul className="space-y-1.5">
                {cat.items.map((item) => (
                  <li key={item} className="text-gray-600 text-xs font-semibold flex items-start gap-1.5">
                    <span className="text-[#c0392b] mt-0.5" aria-hidden="true">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
