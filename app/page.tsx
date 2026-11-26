import { HomeHero } from '@/components/home/hero'
import { TripBriefSection, HowItWorks, ServicePreview, Destinations, TrustSection } from '@/components/home/sections'
import { FinalCta } from '@/components/sections/final-cta'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <TripBriefSection />
      <HowItWorks />
      <ServicePreview />
      <Destinations />
      <TrustSection />
      <FinalCta />
    </>
  )
}
