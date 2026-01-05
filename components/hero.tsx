"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Shield, Users, Zap, Crown, Heart } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function Hero() {
  const router = useRouter()
  const [headline, setHeadline] = useState<string | null>(null)
  const [subheadline, setSubheadline] = useState<string | null>(null)

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem("wysiwyg:page:hero") : null
      if (raw) {
        const data = JSON.parse(raw)
        if (typeof data?.title === "string") setHeadline(data.title)
        if (typeof data?.meta_description === "string") setSubheadline(data.meta_description)
      }
    } catch {
      // ignore
    }
  }, [])

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-900/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-6">
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 px-3 py-1">
                <Shield className="w-3 h-3 mr-1" />
                100% Seguro
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 px-3 py-1">
                <Users className="w-3 h-3 mr-1" />
                +500K Usuários
              </Badge>
              <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 px-3 py-1">
                <Star className="w-3 h-3 mr-1" />
                4.9/5 Avaliação
              </Badge>
            </div>

            {/* Main Headline */}
            {headline ? (
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                {headline}
              </h1>
            ) : (
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                A Melhor
                <br />
                <span className="gradient-text">Plataforma</span>
                <br />
                de Entretenimento
              </h1>
            )}

            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0">
              {subheadline
                ? subheadline
                : "Conecte-se com as melhores modelos, acompanhantes e criadoras de conteúdo do Brasil. Experiências exclusivas e seguras."}
            </p>

            {/* Special Offer */}
            <div className="bg-gradient-to-r from-pink-900/30 to-purple-900/30 border border-pink-500/30 rounded-2xl p-6 mb-8">
              <div className="flex items-center justify-center lg:justify-start mb-3">
                <Zap className="w-5 h-5 text-yellow-400 mr-2" />
                <span className="text-yellow-400 font-semibold">OFERTA ESPECIAL</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Ganhe 1.000 SpicyCoins Grátis!</h3>
              <p className="text-gray-300">Cadastre-se agora e receba moedas para começar sua jornada</p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold"
                onClick={() => router.push("/auth/sign-up")}
              >
                Começar Agora - Grátis
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg font-semibold bg-transparent"
                onClick={() => {
                  const element = document.getElementById("platforms")
                  element?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Explorar Plataformas
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center justify-center lg:justify-start gap-6 mt-8 text-gray-400">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">500K+</div>
                <div className="text-sm">Usuários Ativos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">10K+</div>
                <div className="text-sm">Modelos Verificadas</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">1M+</div>
                <div className="text-sm">Interações Diárias</div>
              </div>
            </div>
          </div>

          {/* Right Content - Platform Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card
              className="bg-gradient-to-br from-pink-900/30 to-rose-900/30 border-pink-500/30 hover:border-pink-400 transition-all duration-300 group cursor-pointer"
              onClick={() => router.push("/luxury-escorts")}
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-pink-600 to-rose-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Luxury Escorts</h3>
                <p className="text-gray-300 text-sm mb-4">Acompanhantes de luxo verificadas</p>
                <div className="text-pink-400 font-semibold">2.5K+ Perfis</div>
              </CardContent>
            </Card>

            <Card
              className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border-purple-500/30 hover:border-purple-400 transition-all duration-300 group cursor-pointer"
              onClick={() => router.push("/content-creators")}
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">SpicyFans</h3>
                <p className="text-gray-300 text-sm mb-4">Conteúdo exclusivo de criadoras</p>
                <div className="text-purple-400 font-semibold">5K+ Criadoras</div>
              </CardContent>
            </Card>

            <Card
              className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border-blue-500/30 hover:border-blue-400 transition-all duration-300 group cursor-pointer"
              onClick={() => router.push("/cam-chat")}
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Cam Chat</h3>
                <p className="text-gray-300 text-sm mb-4">Vídeo chamadas ao vivo</p>
                <div className="text-blue-400 font-semibold">24/7 Online</div>
              </CardContent>
            </Card>

            <Card
              className="bg-gradient-to-br from-gold-900/30 to-yellow-900/30 border-gold-500/30 hover:border-gold-400 transition-all duration-300 group cursor-pointer"
              onClick={() => router.push("/spicytube")}
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-gold-500 to-yellow-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">SpicyTube</h3>
                <p className="text-gray-300 text-sm mb-4">Vídeos premium e lives</p>
                <div className="text-gold-400 font-semibold">100K+ Vídeos</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
