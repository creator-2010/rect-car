import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { CarListing } from '@/components/car-listing'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <CarListing />
      <Footer />
    </main>
  )
}
