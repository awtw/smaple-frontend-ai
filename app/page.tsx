import { HeroSection } from '@/components/sections/HeroSection'
import { FeaturedProducts } from '@/components/sections/FeaturedProducts'
import { AboutPreview } from '@/components/sections/AboutPreview'

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeaturedProducts />
      <AboutPreview />
    </div>
  )
}

