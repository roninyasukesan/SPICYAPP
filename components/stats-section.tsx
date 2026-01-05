"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Users, Crown, Heart, Zap, Shield, TrendingUp } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: "500K+",
    label: "Usuários Ativos",
    color: "from-blue-500 to-cyan-500",
    bgColor: "from-blue-900/30 to-cyan-900/30",
    borderColor: "border-blue-500/30",
  },
  {
    icon: Crown,
    value: "10K+",
    label: "Modelos Verificadas",
    color: "from-gold-500 to-yellow-500",
    bgColor: "from-gold-900/30 to-yellow-900/30",
    borderColor: "border-gold-500/30",
  },
  {
    icon: Heart,
    value: "1M+",
    label: "Interações Diárias",
    color: "from-pink-500 to-rose-500",
    bgColor: "from-pink-900/30 to-rose-900/30",
    borderColor: "border-pink-500/30",
  },
  {
    icon: Zap,
    value: "2.5M+",
    label: "SpicyCoins em Circulação",
    color: "from-purple-500 to-indigo-500",
    bgColor: "from-purple-900/30 to-indigo-900/30",
    borderColor: "border-purple-500/30",
  },
  {
    icon: Shield,
    value: "99.9%",
    label: "Uptime da Plataforma",
    color: "from-green-500 to-emerald-500",
    bgColor: "from-green-900/30 to-emerald-900/30",
    borderColor: "border-green-500/30",
  },
  {
    icon: TrendingUp,
    value: "4.9/5",
    label: "Avaliação dos Usuários",
    color: "from-orange-500 to-red-500",
    bgColor: "from-orange-900/30 to-red-900/30",
    borderColor: "border-orange-500/30",
  },
]

export default function StatsSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Números que <span className="gradient-text">Impressionam</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Nossa plataforma cresce a cada dia, conectando milhares de pessoas em experiências únicas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className={`bg-gradient-to-br ${stat.bgColor} ${stat.borderColor} hover:scale-105 transition-all duration-300 group`}
            >
              <CardContent className="p-8 text-center">
                <div
                  className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}
                >
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-300 text-lg">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center justify-center gap-3">
              <Shield className="w-8 h-8 text-green-400" />
              <div>
                <div className="text-white font-semibold">Segurança Garantida</div>
                <div className="text-gray-400 text-sm">Verificação em múltiplas camadas</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <Zap className="w-8 h-8 text-yellow-400" />
              <div>
                <div className="text-white font-semibold">Suporte 24/7</div>
                <div className="text-gray-400 text-sm">Atendimento sempre disponível</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <Heart className="w-8 h-8 text-pink-400" />
              <div>
                <div className="text-white font-semibold">Satisfação Garantida</div>
                <div className="text-gray-400 text-sm">98% de usuários satisfeitos</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
