import { Header } from "@/components/header"
import Hero from "@/components/hero"
import StatsSection from "@/components/stats-section"
import PlatformsSection from "@/components/platforms-section"
import FeaturesSection from "@/components/features-section"
import SearchFilters from "@/components/search-filters"
import FeaturedProfiles from "@/components/featured-profiles"
import SpicyCoinsSection from "@/components/spicy-coins-section"
import CtaSection from "@/components/cta-section"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "SpicyModels - Plataforma Premium de Entretenimento Adulto",
  description:
    "Conecte-se com acompanhantes de luxo, criadores de conteúdo e desfrute de experiências premium. Cadastre-se grátis e ganhe 1000 SpicyCoins.",
  keywords: "acompanhantes, conteúdo adulto, entretenimento premium, spicymodels",
}

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Hero />
        <StatsSection />
        <PlatformsSection />
        <FeaturesSection />
        <SearchFilters />
        <FeaturedProfiles />
        <SpicyCoinsSection />
        <CtaSection />
      </main>
    </>
  )
}
