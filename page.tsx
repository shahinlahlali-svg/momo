import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import Concept from "@/components/concept"
import Menu from "@/components/menu"
import AboutContact from "@/components/about-contact"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Concept />
      <Menu />
      <AboutContact />
    </main>
  )
}
