import { Suspense } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContentCreatorsInterface } from "@/components/content-creators-interface"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "SpicyFans - Criadoras de Conteúdo +18 - SpicyModels",
  description: "Plataforma para criadoras de conteúdo adulto premium",
}

export default function ContentCreatorsPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <main>
        <Suspense fallback={<div className="min-h-screen bg-dark-950 animate-pulse" />}>
          <ContentCreatorsInterface />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
