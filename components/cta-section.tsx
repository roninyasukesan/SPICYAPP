"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Gift, Star, Zap, Crown, Shield, Users } from "lucide-react"

export default function CtaSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="container mx-auto px-4">
        <Card className="bg-gradient-to-r from-pink-900/30 via-purple-900/30 to-indigo-900/30 border border-pink-500/30 max-w-6xl mx-auto overflow-hidden">
          <CardContent className="p-0">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Left Content */}
              <div className="p-8 lg:p-12">
                <div className="flex items-center gap-2 mb-4">
                  <Gift className="w-6 h-6 text-yellow-400" />
                  <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 px-3 py-1">
                    OFERTA ESPECIAL
                  </Badge>
                </div>

                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                  Ganhe <span className="gradient-text">1.000 SpicyCoins</span> Grátis!
                </h2>

                <p className="text-xl text-gray-300 mb-8">
                  Cadastre-se agora e receba moedas para começar sua jornada na melhor plataforma de entretenimento
                  adulto do Brasil.
                </p>

                {/* Benefits List */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                    <span className="text-gray-300">Acesso a todas as 4 plataformas</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                    <span className="text-gray-300">1.000 SpicyCoins de bônus</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                    <span className="text-gray-300">Perfil verificado gratuitamente</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                    <span className="text-gray-300">Suporte prioritário por 30 dias</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                    <span className="text-gray-300">Acesso a conteúdos exclusivos</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold"
                  >
                    Cadastrar e Ganhar Agora
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg font-semibold bg-transparent"
                  >
                    Saber Mais
                  </Button>
                </div>

                {/* Trust Indicators */}
                <div className="flex items-center gap-6 mt-8 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Shield className="w-4 h-4 text-green-400" />
                    <span>100% Seguro</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-blue-400" />
                    <span>500K+ Usuários</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span>4.9/5 Avaliação</span>
                  </div>
                </div>
              </div>

              {/* Right Content - Features Grid */}
              <div className="bg-gradient-to-br from-gray-900/50 to-black/50 p-8 lg:p-12 flex items-center">
                <div className="grid grid-cols-2 gap-6 w-full">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-pink-600 to-rose-600 flex items-center justify-center">
                      <Crown className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">Luxury Escorts</h3>
                    <p className="text-gray-400 text-sm">Acompanhantes verificadas</p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center">
                      <Star className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">SpicyFans</h3>
                    <p className="text-gray-400 text-sm">Conteúdo exclusivo</p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center">
                      <Zap className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">Cam Chat</h3>
                    <p className="text-gray-400 text-sm">Vídeo chamadas ao vivo</p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-gold-500 to-yellow-600 flex items-center justify-center">
                      <Gift className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">SpicyTube</h3>
                    <p className="text-gray-400 text-sm">Vídeos premium</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bottom Social Proof */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">Junte-se a milhares de usuários satisfeitos</p>
          <div className="flex items-center justify-center gap-8 text-gray-500">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-rose-500" />
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500" />
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500" />
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gold-500 to-yellow-500 flex items-center justify-center text-xs text-white font-bold">
                  +500K
                </div>
              </div>
              <span className="text-sm">usuários ativos</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
