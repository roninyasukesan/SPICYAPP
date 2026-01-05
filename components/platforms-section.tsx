"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Crown, Heart, Video, Play, Users, Star, Zap, Shield } from "lucide-react"
import { useRouter } from "next/navigation"

const platforms = [
  {
    id: "luxury-escorts",
    name: "Luxury Escorts",
    description: "Acompanhantes de luxo verificadas e exclusivas",
    icon: Crown,
    color: "from-pink-600 to-rose-600",
    bgColor: "from-pink-900/20 to-rose-900/20",
    borderColor: "border-pink-500/30",
    stats: {
      users: "2.5K+",
      rating: "4.9",
      verified: "100%",
    },
    features: ["Perfis verificados", "Localização precisa", "Avaliações reais", "Chat seguro"],
    href: "/luxury-escorts",
  },
  {
    id: "spicyfans",
    name: "SpicyFans",
    description: "Conteúdo exclusivo de criadoras de conteúdo",
    icon: Heart,
    color: "from-purple-600 to-indigo-600",
    bgColor: "from-purple-900/20 to-indigo-900/20",
    borderColor: "border-purple-500/30",
    stats: {
      users: "5K+",
      rating: "4.8",
      verified: "95%",
    },
    features: ["Conteúdo exclusivo", "Assinaturas mensais", "Lives privadas", "Mensagens diretas"],
    href: "/content-creators",
  },
  {
    id: "cam-chat",
    name: "Cam Chat",
    description: "Vídeo chamadas ao vivo com modelos",
    icon: Video,
    color: "from-blue-600 to-cyan-600",
    bgColor: "from-blue-900/20 to-cyan-900/20",
    borderColor: "border-blue-500/30",
    stats: {
      users: "24/7",
      rating: "4.7",
      verified: "Online",
    },
    features: ["Vídeo HD", "Chat privado", "Salas VIP", "Gravações"],
    href: "/cam-chat",
  },
  {
    id: "spicytube",
    name: "SpicyTube",
    description: "Vídeos premium e transmissões ao vivo",
    icon: Play,
    color: "from-gold-500 to-yellow-600",
    bgColor: "from-gold-900/20 to-yellow-900/20",
    borderColor: "border-gold-500/30",
    stats: {
      users: "100K+",
      rating: "4.9",
      verified: "Vídeos",
    },
    features: ["Qualidade 4K", "Lives exclusivas", "Download offline", "Playlists personalizadas"],
    href: "/spicytube",
  },
]

export default function PlatformsSection() {
  const router = useRouter()

  return (
    <section id="platforms" className="py-16 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nossas <span className="gradient-text">Plataformas</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Quatro experiências únicas em uma só plataforma. Escolha a que mais combina com você.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {platforms.map((platform) => (
            <Card
              key={platform.id}
              className={`bg-gradient-to-br ${platform.bgColor} ${platform.borderColor} hover:border-opacity-60 transition-all duration-300 group overflow-hidden`}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-4 rounded-xl bg-gradient-to-r ${platform.color} group-hover:scale-110 transition-transform`}
                    >
                      <platform.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-white mb-1">{platform.name}</CardTitle>
                      <p className="text-gray-300">{platform.description}</p>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{platform.stats.users}</div>
                    <div className="text-gray-400 text-sm">
                      {platform.id === "cam-chat" ? "Disponível" : "Usuários"}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-xl font-bold text-white">{platform.stats.rating}</span>
                    </div>
                    <div className="text-gray-400 text-sm">Avaliação</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">{platform.stats.verified}</div>
                    <div className="text-gray-400 text-sm">
                      {platform.id === "spicytube" ? "Conteúdo" : "Verificados"}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {platform.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                    <Shield className="w-3 h-3 mr-1" />
                    Seguro
                  </Badge>
                  <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                    <Zap className="w-3 h-3 mr-1" />
                    Rápido
                  </Badge>
                  <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                    <Users className="w-3 h-3 mr-1" />
                    Verificado
                  </Badge>
                </div>

                <Button
                  onClick={() => router.push(platform.href)}
                  className={`w-full bg-gradient-to-r ${platform.color} text-white hover:opacity-90 transition-opacity text-lg py-6`}
                >
                  Explorar {platform.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-pink-900/30 to-purple-900/30 border border-pink-500/30 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">Pronto para Começar?</h3>
            <p className="text-xl text-gray-300 mb-6">
              Cadastre-se grátis e ganhe 1.000 SpicyCoins para explorar todas as plataformas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => router.push("/auth/sign-up")}
                className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 px-8 py-4 text-lg"
              >
                Cadastrar Grátis
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => router.push("/sobre")}
                className="border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg bg-transparent"
              >
                Saber Mais
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
