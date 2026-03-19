"use client"

import { useState, useEffect } from "react"
import { Menu, X, Phone } from "lucide-react"

const INSTAGRAM_URL = "https://www.instagram.com/lecapdeleau_?igsh=bXg0NnNqcmwwcWk5"
const GOOGLE_AVIS_URL = "https://www.google.com/maps/place/LE+CAP+DE+L'EAU/@-3.1624555,0,2z/data=!3m1!5s0x47e6138f0acd2d83:0x415b101de0199984!4m8!3m7!1s0x47e61361a5b2539d:0x32bf949e5d231a45!8m2!3d48.9255841!4d2.5208759!9m1!1b1!16s%2Fg%2F11p5n9mmc4?authuser=2&entry=ttu&g_ep=EgoyMDI2MDMwOS4wIKXMDSoASAFQAw%3D%3D"
const TIKTOK_URL = "https://www.tiktok.com/@lecapdeleausevran?_r=1&_t=ZS-94c8E2SopBh"
const WIFI_SSID = "Livebox-AC22_wifi_invite"
const WIFI_PASSWORD = "zb2Lq4ovfbLaV5uM5m"

const navLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#concept", label: "Notre Concept" },
  { href: "#menu", label: "Menu" },
  { href: "#a-propos", label: "À Propos" },
  { href: "#contact", label: "Contact" },
]

function CapDeLeauLogo({ size = 80 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer navy circle */}
      <circle cx="60" cy="60" r="58" fill="#1a3a6b" />
      {/* Gold border ring */}
      <circle cx="60" cy="60" r="58" fill="none" stroke="#c9a84c" strokeWidth="3" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="#c9a84c" strokeWidth="1.2" />

      {/* "RESTAURANT" curved text at top */}
      <path id="topArc" d="M 18 60 A 42 42 0 0 1 102 60" fill="none" />
      <text
        fontSize="9"
        fontFamily="Arial, sans-serif"
        fill="#c9a84c"
        letterSpacing="3.5"
        fontWeight="bold"
      >
        <textPath href="#topArc" startOffset="5%">RESTAURANT</textPath>
      </text>

      {/* Fish silhouette — body */}
      <ellipse cx="57" cy="57" rx="18" ry="10" fill="white" />
      {/* Fish tail */}
      <polygon points="75,57 88,47 88,67" fill="white" />
      {/* Fish eye */}
      <circle cx="44" cy="54" r="2.5" fill="#1a3a6b" />
      <circle cx="44" cy="54" r="1" fill="white" />
      {/* Fish dorsal fin */}
      <path d="M 52 47 Q 60 38 68 47" fill="white" stroke="white" strokeWidth="0.5" />
      {/* Fish pectoral fin */}
      <path d="M 55 62 Q 60 68 65 62" fill="white" stroke="white" strokeWidth="0.5" />

      {/* Wavy lines under fish */}
      <path
        d="M 28 72 Q 33 68 38 72 Q 43 76 48 72 Q 53 68 58 72 Q 63 76 68 72 Q 73 68 78 72 Q 83 76 88 72"
        stroke="#c9a84c"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Stars */}
      <text x="24" y="64" fontSize="10" fill="#c9a84c" textAnchor="middle">★</text>
      <text x="96" y="64" fontSize="10" fill="#c9a84c" textAnchor="middle">★</text>

      {/* "le Cap de" in italic */}
      <text
        x="60"
        y="88"
        fontSize="10"
        fontFamily="Georgia, 'Times New Roman', serif"
        fill="white"
        textAnchor="middle"
        fontStyle="italic"
      >
        le Cap de
      </text>

      {/* "L'eau" bold large */}
      <text
        x="60"
        y="103"
        fontSize="16"
        fontFamily="Georgia, 'Times New Roman', serif"
        fill="white"
        textAnchor="middle"
        fontWeight="bold"
        fontStyle="italic"
      >
        {"L'eau"}
      </text>
    </svg>
  )
}

export { CapDeLeauLogo }

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showWifi, setShowWifi] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyPassword = () => {
    navigator.clipboard.writeText(WIFI_PASSWORD)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleClick = (href: string) => {
    setIsOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#1a3a6b] shadow-xl py-1" : "bg-[#1a3a6b] py-2"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleClick("#accueil")}
          className="flex items-center gap-3 focus:outline-none"
          aria-label="Le Cap de l'Eau — retour accueil"
        >
          <CapDeLeauLogo size={70} />
          <div className="hidden sm:block text-left">
            <span className="block text-white font-bold text-lg leading-tight tracking-wide" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>
              Le Cap de l'Eau
            </span>
            <span className="block text-[#c9a84c] text-xs tracking-[0.2em] uppercase font-semibold">
              Restaurant Poissons & Fruits de Mer
            </span>
          </div>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleClick(link.href)}
                className="text-white/85 hover:text-[#c9a84c] text-sm font-semibold tracking-wide transition-colors duration-200 focus:outline-none uppercase"
                style={{ fontFamily: "Arial, sans-serif", letterSpacing: "0.05em" }}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Social + Phone CTAs */}
        <div className="hidden md:flex items-center gap-2">
          {/* Instagram */}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Notre Instagram"
            className="flex items-center gap-2 bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] hover:opacity-90 text-white px-3 py-2 rounded-lg text-sm font-bold transition-opacity duration-200"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            Instagram
          </a>
          {/* TikTok */}
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Notre TikTok"
            className="flex items-center gap-2 bg-black hover:bg-gray-900 text-white px-3 py-2 rounded-lg text-sm font-bold transition-colors duration-200"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white" aria-hidden="true">
              <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.17 8.17 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z"/>
            </svg>
            TikTok
          </a>
          {/* Google Avis */}
          <a
            href={GOOGLE_AVIS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nos avis Google"
            className="flex items-center gap-2 bg-white hover:bg-gray-100 text-gray-800 border border-gray-200 px-3 py-2 rounded-lg text-sm font-bold transition-colors duration-200"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Google Avis
          </a>
          {/* WiFi */}
          <button
            onClick={() => setShowWifi(true)}
            className="flex items-center gap-2 bg-[#1a3a6b] hover:bg-[#142d55] text-white border border-white/30 px-3 py-2 rounded-lg text-sm font-bold transition-colors duration-200"
            aria-label="Voir le mot de passe WiFi"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
              <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
              <circle cx="12" cy="20" r="1" fill="white" stroke="none"/>
            </svg>
            WiFi
          </button>
          {/* Phone */}
          <a
            href="tel:0143831027"
            className="flex items-center gap-2 bg-[#c9a84c] hover:bg-[#b8933e] text-white px-3 py-2 rounded-lg text-sm font-bold transition-colors duration-200"
            aria-label="Appeler le restaurant"
          >
            <Phone size={14} aria-hidden="true" />
            01 43 83 10 27
          </a>
        </div>

        {/* WiFi Modal */}
        {showWifi && (
          <div
            className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4"
            onClick={() => setShowWifi(false)}
          >
            <div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={() => setShowWifi(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                aria-label="Fermer"
              >
                <X size={20} />
              </button>

              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 bg-[#1a3a6b] rounded-full flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
                    <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
                    <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
                    <circle cx="12" cy="20" r="1" fill="white" stroke="none"/>
                  </svg>
                </div>
              </div>

              <h2 className="text-center text-[#1a3a6b] font-black text-xl mb-1" style={{ fontFamily: "Arial Black, sans-serif" }}>
                WiFi Invité
              </h2>
              <p className="text-center text-gray-400 text-xs mb-5">Connexion gratuite pour nos clients</p>

              {/* SSID */}
              <div className="bg-gray-50 rounded-xl p-4 mb-3">
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">Réseau (SSID)</p>
                <p className="text-[#1a3a6b] font-black text-sm" style={{ fontFamily: "Arial Black, sans-serif" }}>{WIFI_SSID}</p>
              </div>

              {/* Password + copy */}
              <div className="bg-gray-50 rounded-xl p-4 mb-5">
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">Mot de passe</p>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[#1a3a6b] font-black text-sm break-all" style={{ fontFamily: "Arial Black, sans-serif" }}>{WIFI_PASSWORD}</p>
                  <button
                    onClick={copyPassword}
                    className="flex-shrink-0 bg-[#1a3a6b] hover:bg-[#142d55] text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors duration-200"
                  >
                    {copied ? "Copié !" : "Copier"}
                  </button>
                </div>
              </div>

              <button
                onClick={() => setShowWifi(false)}
                className="w-full bg-[#c9a84c] hover:bg-[#b8933e] text-white font-black py-3 rounded-xl text-sm transition-colors duration-200"
                style={{ fontFamily: "Arial Black, sans-serif" }}
              >
                Fermer
              </button>
            </div>
          </div>
        )}

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white p-2 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#1a3a6b] border-t border-white/20 px-4 pb-4 pt-2">
          <ul className="flex flex-col gap-1" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleClick(link.href)}
                  className="w-full text-left text-white/85 hover:text-[#c9a84c] hover:bg-white/10 px-4 py-3 rounded-lg text-sm font-semibold uppercase tracking-wide transition-colors duration-200 focus:outline-none"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className="mt-2">
              <a
                href="tel:0143831027"
                className="flex items-center gap-2 text-[#c9a84c] font-bold px-4 py-3"
                onClick={() => setIsOpen(false)}
              >
                <Phone size={14} />
                01 43 83 10 27
              </a>
            </li>
            <li className="flex gap-2 px-4 pb-1">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white py-2 rounded-lg text-sm font-bold"
                onClick={() => setIsOpen(false)}
              >
                Instagram
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-black text-white py-2 rounded-lg text-sm font-bold"
                onClick={() => setIsOpen(false)}
              >
                TikTok
              </a>
            </li>
            <li className="flex gap-2 px-4 pb-2">
              <a
                href={GOOGLE_AVIS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-white text-gray-800 border border-gray-200 py-2 rounded-lg text-sm font-bold"
                onClick={() => setIsOpen(false)}
              >
                Google Avis
              </a>
              <button
                onClick={() => { setIsOpen(false); setShowWifi(true) }}
                className="flex-1 flex items-center justify-center gap-2 bg-[#1a3a6b] border border-white/30 text-white py-2 rounded-lg text-sm font-bold"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
                  <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
                  <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
                  <circle cx="12" cy="20" r="1" fill="white" stroke="none"/>
                </svg>
                WiFi
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
