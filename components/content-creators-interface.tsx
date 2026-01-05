"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Search,
  Filter,
  MapPin,
  Star,
  Sparkles,
  Shield,
  MessageCircle,
  Heart,
  Users,
  Play,
  Video,
  ImageIcon,
  Zap,
  Award,
  Verified,
  Crown,
} from "lucide-react"
import type { ContentCreator, ContentCreatorFilters } from "@/types/content-creators"

// Mock data para demonstração
const mockCreators: ContentCreator[] = [
  {
    id: "1",
    username: "luna_goddess",
    displayName: "Luna Goddess",
    age: 24,
    location: { city: "São Paulo", state: "SP", country: "Brasil" },
    avatar: "/placeholder.svg?height=200&width=200",
    coverImage: "/placeholder.svg?height=300&width=800",
    bio: "Criadora de conteúdo sensual e artístico. Especialista em fotografia boudoir e vídeos personalizados.",
    categories: ["Sensual", "Artístico", "Fetiche", "Personalizado"],
    tags: ["Morena", "Tatuada", "Piercing", "Alternativa"],
    verified: true,
    premium: true,
    rating: 4.9,
    followers: 15420,
    likes: 89340,
    posts: 234,
    videos: 89,
    photos: 145,
    liveStreams: 67,
    joinedDate: "2023-01-15",
    lastActive: "Online agora",
    subscription: { monthly: 29.99, yearly: 299.99, lifetime: 999.99 },
    tips: { enabled: true, minimum: 5, suggested: [10, 25, 50, 100] },
    customContent: { enabled: true, basePrice: 50, deliveryTime: "24-48h" },
    liveShows: { enabled: true, pricePerMinute: 3.99, minimumDuration: 10 },
    messaging: { enabled: true, pricePerMessage: 2.99, responseTime: "1-2h" },
    content: { photos: 145, videos: 89, liveStreams: 67, stories: 23 },
    earnings: { total: 45670, thisMonth: 8920, lastMonth: 7650 },
    socialMedia: { instagram: "@luna_goddess_", twitter: "@lunagoddess" },
    preferences: {
      contentTypes: ["Fotos", "Vídeos", "Live", "Personalizado"],
      themes: ["Sensual", "Artístico", "Fetiche"],
      fetishes: ["Pés", "Lingerie", "Roleplay"],
      kinks: ["Dominação", "Submissão"],
      limits: ["Extremo", "Ilegal"],
    },
    equipment: {
      camera: "Canon EOS R6",
      lighting: "Softbox LED",
      audio: "Rode VideoMic",
      streaming: "OBS Studio",
    },
    schedule: {
      timezone: "America/Sao_Paulo",
      availability: {
        monday: { start: "20:00", end: "02:00", available: true },
        tuesday: { start: "20:00", end: "02:00", available: true },
        wednesday: { start: "20:00", end: "02:00", available: false },
        thursday: { start: "20:00", end: "02:00", available: true },
        friday: { start: "19:00", end: "03:00", available: true },
        saturday: { start: "19:00", end: "03:00", available: true },
        sunday: { start: "20:00", end: "01:00", available: true },
      },
    },
    analytics: { views: 234567, engagement: 8.5, retention: 75, conversion: 12 },
    payouts: { method: "PIX", frequency: "weekly", minimum: 100, nextPayout: "2024-01-15" },
    verification: { identity: true, age: true, address: true, banking: true },
    safety: { blockedUsers: [], reportedUsers: [], moderationLevel: "moderate" },
  },
  {
    id: "2",
    username: "scarlett_fire",
    displayName: "Scarlett Fire",
    age: 26,
    location: { city: "Rio de Janeiro", state: "RJ", country: "Brasil" },
    avatar: "/placeholder.svg?height=200&width=200",
    coverImage: "/placeholder.svg?height=300&width=800",
    bio: "Modelo internacional e criadora de conteúdo premium. Especialista em conteúdo de alta qualidade.",
    categories: ["Premium", "Modelo", "Internacional", "Luxo"],
    tags: ["Ruiva", "Modelo", "Internacional", "Luxo"],
    verified: true,
    premium: true,
    rating: 4.8,
    followers: 28750,
    likes: 156780,
    posts: 189,
    videos: 67,
    photos: 122,
    liveStreams: 45,
    joinedDate: "2022-08-20",
    lastActive: "2 horas atrás",
    subscription: { monthly: 49.99, yearly: 499.99, lifetime: 1499.99 },
    tips: { enabled: true, minimum: 10, suggested: [20, 50, 100, 200] },
    customContent: { enabled: true, basePrice: 100, deliveryTime: "48-72h" },
    liveShows: { enabled: true, pricePerMinute: 5.99, minimumDuration: 15 },
    messaging: { enabled: true, pricePerMessage: 4.99, responseTime: "2-4h" },
    content: { photos: 122, videos: 67, liveStreams: 45, stories: 18 },
    earnings: { total: 78920, thisMonth: 12450, lastMonth: 11230 },
    socialMedia: { instagram: "@scarlett_fire_", onlyfans: "@scarlettfire" },
    preferences: {
      contentTypes: ["Fotos profissionais", "Vídeos HD", "Live premium"],
      themes: ["Luxo", "Elegante", "Sensual"],
      fetishes: ["Lingerie de luxo", "Salto alto", "Roleplay"],
      kinks: ["Dominação suave"],
      limits: ["Extremo", "Degradante"],
    },
    equipment: {
      camera: "Sony A7R IV",
      lighting: "Profissional LED",
      audio: "Shure SM7B",
      streaming: "Streamlabs OBS",
    },
    schedule: {
      timezone: "America/Sao_Paulo",
      availability: {
        monday: { start: "21:00", end: "01:00", available: true },
        tuesday: { start: "21:00", end: "01:00", available: false },
        wednesday: { start: "21:00", end: "01:00", available: true },
        thursday: { start: "21:00", end: "01:00", available: true },
        friday: { start: "20:00", end: "02:00", available: true },
        saturday: { start: "20:00", end: "02:00", available: true },
        sunday: { start: "21:00", end: "01:00", available: false },
      },
    },
    analytics: { views: 456789, engagement: 9.2, retention: 82, conversion: 18 },
    payouts: { method: "Transferência", frequency: "bi-weekly", minimum: 200, nextPayout: "2024-01-20" },
    verification: { identity: true, age: true, address: true, banking: true },
    safety: { blockedUsers: [], reportedUsers: [], moderationLevel: "strict" },
  },
]

export function ContentCreatorsInterface() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filters, setFilters] = useState<ContentCreatorFilters>({})
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedCreator, setSelectedCreator] = useState<ContentCreator | null>(null)

  const filteredCreators = useMemo(() => {
    return mockCreators.filter((creator) => {
      if (
        searchTerm &&
        !creator.displayName.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !creator.username.toLowerCase().includes(searchTerm.toLowerCase())
      ) {
        return false
      }

      if (filters.verified && !creator.verified) return false
      if (filters.premium && !creator.premium) return false
      if (filters.rating && creator.rating < filters.rating) return false

      return true
    })
  }, [searchTerm, filters])

  return (
    <div className="min-h-screen bg-dark-950">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-dark-900 via-dark-800 to-dark-900">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-purple-500/20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Sparkles className="h-12 w-12 text-pink-500 mr-4" />
              <h1 className="text-5xl font-bold gradient-text">SpicyFans</h1>
            </div>
            <p className="text-xl text-gray-300 mb-8">
              Plataforma premium para criadoras de conteúdo adulto verificadas
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Badge className="bg-pink-500/20 text-pink-400 border-pink-500/30">
                <Shield className="h-4 w-4 mr-1" />
                100% Verificadas
              </Badge>
              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                <Award className="h-4 w-4 mr-1" />
                Conteúdo Premium
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                <Zap className="h-4 w-4 mr-1" />
                Lives Exclusivas
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-dark-900 border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Buscar criadoras..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-dark-800 border-gray-700 text-white"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="border-gray-700 bg-transparent">
                <Filter className="h-4 w-4 mr-2" />
                Filtros
              </Button>
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                onClick={() => setViewMode("grid")}
                className="border-gray-700"
              >
                Grid
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                onClick={() => setViewMode("list")}
                className="border-gray-700"
              >
                Lista
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">{filteredCreators.length} Criadoras Disponíveis</h2>
            <p className="text-gray-400">Todas verificadas com conteúdo premium</p>
          </div>

          <div
            className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}
          >
            {filteredCreators.map((creator) => (
              <Card key={creator.id} className="bg-dark-800 border-gray-700 overflow-hidden card-hover">
                <div className="relative">
                  <img
                    src={creator.coverImage || "/placeholder.svg"}
                    alt={creator.displayName}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {creator.verified && (
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                        <Verified className="h-3 w-3 mr-1" />
                        Verificada
                      </Badge>
                    )}
                    {creator.premium && (
                      <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30">
                        <Crown className="h-3 w-3 mr-1" />
                        Premium
                      </Badge>
                    )}
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 flex items-center">
                      <Star className="h-3 w-3 text-yellow-400 mr-1" />
                      <span className="text-white text-sm">{creator.rating}</span>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <img
                      src={creator.avatar || "/placeholder.svg"}
                      alt={creator.displayName}
                      className="w-16 h-16 rounded-full border-4 border-white"
                    />
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <div className="bg-black/70 backdrop-blur-sm rounded-lg px-2 py-1">
                      <span className="text-white text-sm">{creator.lastActive}</span>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-white font-bold text-lg">{creator.displayName}</h3>
                      <p className="text-gray-400 text-sm">@{creator.username}</p>
                      <div className="flex items-center text-gray-300 text-sm mt-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {creator.location.city}, {creator.location.state}
                      </div>
                    </div>

                    <p className="text-gray-300 text-sm line-clamp-2">{creator.bio}</p>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-400">
                        <Users className="h-3 w-3 mr-1" />
                        {creator.followers.toLocaleString()} seguidores
                      </div>
                      <div className="flex items-center text-gray-400">
                        <Heart className="h-3 w-3 mr-1" />
                        {creator.likes.toLocaleString()} likes
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Assinatura:</span>
                      <span className="text-pink-400 font-bold">R$ {creator.subscription.monthly}/mês</span>
                    </div>

                    <div className="grid grid-cols-4 gap-2 text-center">
                      <div className="bg-dark-700 rounded-lg p-2">
                        <ImageIcon className="h-4 w-4 mx-auto text-blue-400 mb-1" />
                        <span className="text-xs text-gray-400">{creator.content.photos}</span>
                      </div>
                      <div className="bg-dark-700 rounded-lg p-2">
                        <Video className="h-4 w-4 mx-auto text-red-400 mb-1" />
                        <span className="text-xs text-gray-400">{creator.content.videos}</span>
                      </div>
                      <div className="bg-dark-700 rounded-lg p-2">
                        <Zap className="h-4 w-4 mx-auto text-purple-400 mb-1" />
                        <span className="text-xs text-gray-400">{creator.content.liveStreams}</span>
                      </div>
                      <div className="bg-dark-700 rounded-lg p-2">
                        <MessageCircle className="h-4 w-4 mx-auto text-green-400 mb-1" />
                        <span className="text-xs text-gray-400">{creator.posts}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {creator.categories.slice(0, 3).map((category) => (
                        <Badge key={category} variant="secondary" className="text-xs">
                          {category}
                        </Badge>
                      ))}
                      {creator.categories.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{creator.categories.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex gap-2 pt-4">
                      <Button className="flex-1 bg-pink-600 hover:bg-pink-700">
                        <Play className="h-4 w-4 mr-2" />
                        Assinar
                      </Button>
                      <Button variant="outline" className="border-gray-600 bg-transparent">
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" className="border-gray-600 bg-transparent">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
