"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Coins, Gift, TrendingUp, Zap, Crown, Star } from "lucide-react"

const coinPackages = [
  {
    id: 1,
    coins: 100,
    price: 10,
    bonus: 0,
    popular: false,
    color: "from-gray-600 to-gray-700",
  },
  {
    id: 2,
    coins: 500,
    price: 45,
    bonus: 50,
    popular: false,
    color: "from-blue-600 to-blue-700",
  },
  {
    id: 3,
    coins: 1000,
    price: 80,
    bonus: 150,
    popular: true,
    color: "from-pink-600 to-purple-600",
  },
  {
    id: 4,
    coins: 2500,
    price: 180,
    bonus: 500,
    popular: false,
    color: "from-gold-500 to-yellow-600",
  },
]

const features = [
  {
    icon: Zap,
    title: "Transações Instantâneas",
    description: "Compre e use seus SpicyCoins imediatamente",
  },
  {
    icon: Crown,
    title: "Benefícios VIP",
    description: "Acesso exclusivo a conteúdos e modelos premium",
  },
  {
    icon: Gift,
    title: "Bônus Diários",
    description: "Ganhe SpicyCoins grátis todos os dias",
  },
  {
    icon: TrendingUp,
    title: "Programa de Fidelidade",
    description: "Quanto mais usa, mais benefícios recebe",
  },
]

const formatNumber = (num: number) => {
  return new Intl.NumberFormat('pt-BR').format(num);
}

export default function SpicyCoinsSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Coins className="w-12 h-12 text-gold-400 mr-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Spicy<span className="gradient-text">Coins</span>
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A moeda oficial da SpicyModels. Compre conteúdos, interaja com modelos e desbloqueie experiências exclusivas
          </p>
        </div>

        {/* Coin Packages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {coinPackages.map((pkg) => (
            <Card
              key={pkg.id}
              className={`relative bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all duration-300 ${
                pkg.popular ? "ring-2 ring-pink-500 scale-105" : ""
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-4 py-1">
                    <Star className="w-3 h-3 mr-1" />
                    Mais Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-4">
                <div
                  className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r ${pkg.color} flex items-center justify-center mb-4`}
                >
                  <Coins className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-white">{formatNumber(pkg.coins)} SC</CardTitle>
                {pkg.bonus > 0 && (
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">+{pkg.bonus} Bônus</Badge>
                )}
              </CardHeader>

              <CardContent className="text-center">
                <div className="mb-4">
                  <span className="text-3xl font-bold text-white">R$ {formatNumber(pkg.price)}</span>
                  <div className="text-gray-400 text-sm">
                    {pkg.bonus > 0 && (
                      <span className="text-green-400">Total: {formatNumber(pkg.coins + pkg.bonus)} SC</span>
                    )}
                  </div>
                </div>

                <Button
                  className={`w-full bg-gradient-to-r ${pkg.color} text-white hover:opacity-90 transition-opacity`}
                >
                  Comprar Agora
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <Card key={index} className="bg-gray-900/30 border-gray-800 text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border-blue-800/50 text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-blue-400 mb-2">2.5M+</div>
              <div className="text-blue-300">SpicyCoins em Circulação</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 border-green-800/50 text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-green-400 mb-2">50K+</div>
              <div className="text-green-300">Transações Diárias</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gold-900/30 to-yellow-900/30 border-gold-800/50 text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-gold-400 mb-2">98%</div>
              <div className="text-gold-300">Satisfação dos Usuários</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
