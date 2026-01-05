"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Shield, Zap, Crown, Heart, Users, Star } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "100% Seguro e Verificado",
    description:
      "Todos os perfis passam por verificação rigorosa. Seus dados estão protegidos com criptografia de ponta.",
    color: "from-green-500 to-emerald-500",
    bgColor: "from-green-900/20 to-emerald-900/20",
    borderColor: "border-green-500/30",
  },
  {
    icon: Zap,
    title: "Experiência Instantânea",
    description: "Plataforma otimizada para velocidade. Conecte-se, converse e interaja sem delays ou travamentos.",
    color: "from-yellow-500 to-orange-500",
    bgColor: "from-yellow-900/20 to-orange-900/20",
    borderColor: "border-yellow-500/30",
  },
  {
    icon: Crown,
    title: "Conteúdo Premium",
    description: "Acesso exclusivo a modelos VIP, conteúdos em alta definição e experiências personalizadas.",
    color: "from-gold-500 to-yellow-600",
    bgColor: "from-gold-900/20 to-yellow-900/20",
    borderColor: "border-gold-500/30",
  },
  {
    icon: Heart,
    title: "Comunidade Ativa",
    description: "Mais de 500K usuários ativos diariamente. Encontre pessoas com os mesmos interesses que você.",
    color: "from-pink-500 to-rose-500",
    bgColor: "from-pink-900/20 to-rose-900/20",
    borderColor: "border-pink-500/30",
  },
  {
    icon: Users,
    title: "Suporte 24/7",
    description: "Nossa equipe está sempre disponível para ajudar. Suporte técnico e atendimento humanizado.",
    color: "from-blue-500 to-cyan-500",
    bgColor: "from-blue-900/20 to-cyan-900/20",
    borderColor: "border-blue-500/30",
  },
  {
    icon: Star,
    title: "Avaliação 4.9/5",
    description:
      "Mais de 100K avaliações positivas. A plataforma de entretenimento adulto mais bem avaliada do Brasil.",
    color: "from-purple-500 to-indigo-500",
    bgColor: "from-purple-900/20 to-indigo-900/20",
    borderColor: "border-purple-500/30",
  },
]

export default function FeaturesSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Por que Escolher a <span className="gradient-text">SpicyModels</span>?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Oferecemos a melhor experiência em entretenimento adulto com segurança, qualidade e inovação
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`bg-gradient-to-br ${feature.bgColor} ${feature.borderColor} hover:border-opacity-60 transition-all duration-300 group h-full`}
            >
              <CardContent className="p-8 text-center h-full flex flex-col">
                <div
                  className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>

                <p className="text-gray-300 leading-relaxed flex-grow">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
            <div className="text-3xl font-bold text-green-400 mb-2">99.9%</div>
            <div className="text-gray-300">Uptime Garantido</div>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
            <div className="text-3xl font-bold text-blue-400 mb-2">SSL</div>
            <div className="text-gray-300">Criptografia Segura</div>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
            <div className="text-3xl font-bold text-purple-400 mb-2">LGPD</div>
            <div className="text-gray-300">Conformidade Total</div>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
            <div className="text-3xl font-bold text-gold-400 mb-2">24/7</div>
            <div className="text-gray-300">Suporte Disponível</div>
          </div>
        </div>
      </div>
    </section>
  )
}
