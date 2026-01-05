"use client"

import Link from "next/link"
import { Crown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function LuxuryEscortsSection() {
  return (
    <section className="w-full bg-dark-900 py-20">
      <div className="container mx-auto px-4 text-center max-w-5xl">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Acompanhantes de Luxo&nbsp;
            <span className="inline-block align-middle">
              <Crown className="inline-block w-7 h-7 text-gold-500" />
            </span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Modelos premium selecionadas, total discrição e alto padrão de atendimento.
          </p>
        </div>

        {/*   Mini-grid de destaque – mock   */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {Array.from({ length: 4 }).map((_, i) => (
            <Link key={i} href="/luxury-escorts" className="group relative">
              <img
                src={`/placeholder.svg?width=400&height=500`}
                alt="Acompanhante de luxo"
                className="rounded-xl object-cover w-full h-60 sm:h-72 lg:h-80 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute bottom-2 left-3 px-3 py-1 bg-black/60 text-sm font-medium text-white rounded-full">
                Modelo&nbsp;{i + 1}
              </span>
            </Link>
          ))}
        </div>

        <Link href="/luxury-escorts">
          <Button className="bg-gradient-to-r from-gold-500 to-yellow-500 hover:from-gold-600 hover:to-yellow-600 px-8 py-6 text-lg font-semibold">
            Explorar Catálogo Completo
          </Button>
        </Link>
      </div>
    </section>
  )
}
