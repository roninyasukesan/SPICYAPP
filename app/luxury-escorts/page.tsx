import { Suspense } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LuxuryEscortsInterface } from "@/components/luxury-escorts-interface"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Acompanhantes de Luxo - Spicy Models",
  description: "Plataforma premium para acompanhantes de luxo verificadas",
}

export default function LuxuryEscortsPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <main>
        <Suspense fallback={<div className="min-h-screen bg-dark-950 animate-pulse" />}>
          <LuxuryEscortsInterface />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
