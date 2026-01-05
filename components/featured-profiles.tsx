"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, MapPin, Heart, MessageCircle } from "lucide-react"
import { useSearchParams, usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

const featuredProfiles = [
  {
    id: 1,
    name: "Isabella Santos",
    age: 25,
    location: "São Paulo, SP",
    rating: 4.9,
    reviews: 127,
    price: "R$ 300/h",
    image: "/placeholder.svg?height=300&width=300",
    verified: true,
    online: true,
    specialties: ["Acompanhante", "Modelo"],
  },
  {
    id: 2,
    name: "Camila Rodriguez",
    age: 23,
    location: "Rio de Janeiro, RJ",
    rating: 4.8,
    reviews: 89,
    price: "R$ 250/h",
    image: "/placeholder.svg?height=300&width=300",
    verified: true,
    online: false,
    specialties: ["Modelo", "Influencer"],
  },
  {
    id: 3,
    name: "Larissa Costa",
    age: 27,
    location: "Brasília, DF",
    rating: 5.0,
    reviews: 156,
    price: "R$ 400/h",
    image: "/placeholder.svg?height=300&width=300",
    verified: true,
    online: true,
    specialties: ["Acompanhante VIP", "Modelo"],
  },
  {
    id: 4,
    name: "Gabriela Lima",
    age: 24,
    location: "Belo Horizonte, MG",
    rating: 4.7,
    reviews: 73,
    price: "R$ 280/h",
    image: "/placeholder.svg?height=300&width=300",
    verified: true,
    online: true,
    specialties: ["Modelo", "Criadora de Conteúdo"],
  },
]

export default function FeaturedProfiles() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const [likedIds, setLikedIds] = useState<number[]>([])

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("likes")
      if (stored) setLikedIds(JSON.parse(stored))
    } catch {
      // ignore
    }
  }, [])

  const toggleLike = (id: number) => {
    setLikedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      try {
        window.localStorage.setItem("likes", JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
  }

  const q = (params.get("q") ?? "").toLowerCase()
  const city = params.get("city")
  const cat = params.get("cat")

  const cityMap: Record<string, string> = {
    sp: "São Paulo, SP",
    rj: "Rio de Janeiro, RJ",
    mg: "Belo Horizonte, MG",
    df: "Brasília, DF",
  }

  const filtered = featuredProfiles.filter((p) => {
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.specialties.some((s) => s.toLowerCase().includes(q)) ||
      p.location.toLowerCase().includes(q)
    const matchCity = !city || p.location === cityMap[city]
    const matchCat =
      !cat ||
      (cat === "escort" && p.specialties.some((s) => s.toLowerCase().includes("acompanhante"))) ||
      (cat === "model" && p.specialties.some((s) => s.toLowerCase().includes("modelo"))) ||
      (cat === "creator" &&
        p.specialties.some((s) => s.toLowerCase().includes("conteúdo") || s.toLowerCase().includes("influencer")))
    return matchQ && matchCity && matchCat
  })

  const clearFilters = () => {
    router.push(pathname)
  }

  return (
    <section className="py-16 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Perfis em <span className="gradient-text">Destaque</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Conheça as modelos e acompanhantes mais populares da nossa plataforma
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((profile) => (
            <Card
              key={profile.id}
              className="bg-gray-900/50 border-gray-800 hover:border-pink-500/50 transition-all duration-300 group overflow-hidden"
            >
              <div className="relative">
                <Avatar className="w-full h-64 rounded-none">
                  <AvatarImage src={profile.image || "/placeholder.svg"} alt={profile.name} className="object-cover" />
                  <AvatarFallback className="w-full h-64 bg-gray-800 text-white text-2xl">
                    {profile.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                {profile.online && (
                  <div className="absolute top-3 right-3">
                    <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">Online</div>
                  </div>
                )}

                {profile.verified && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-blue-500 text-white">✓ Verificada</Badge>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className={`flex-1 ${likedIds.includes(profile.id) ? "bg-pink-700" : "bg-pink-600"} hover:bg-pink-700`}
                      onClick={() => toggleLike(profile.id)}
                    >
                      <Heart className="w-4 h-4 mr-1" />
                      {likedIds.includes(profile.id) ? "Curtido" : "Curtir"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-white text-white hover:bg-white hover:text-black bg-transparent"
                      onClick={() => router.push("/social/messages")}
                    >
                      <MessageCircle className="w-4 h-4 mr-1" />
                      Chat
                    </Button>
                  </div>
                </div>
              </div>

              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-white">{profile.name}</h3>
                  <span className="text-pink-400 font-bold">{profile.price}</span>
                </div>

                <div className="flex items-center text-gray-400 text-sm mb-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  {profile.location}
                </div>

                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-white ml-1 font-semibold">{profile.rating}</span>
                    <span className="text-gray-400 ml-1">({profile.reviews} avaliações)</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {profile.specialties.map((specialty, index) => (
                    <Badge key={index} variant="secondary" className="text-xs bg-gray-800 text-gray-300">
                      {specialty}
                    </Badge>
                  ))}
                </div>

                <Button
                  asChild
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700"
                >
                  <a href={`/profile/${profile.id}`}>Ver Perfil Completo</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-white bg-transparent"
            onClick={clearFilters}
          >
            Ver Todos os Perfis
          </Button>
        </div>
      </div>
    </section>
  )
}
