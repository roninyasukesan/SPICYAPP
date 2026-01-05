"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Star,
  MapPin,
  Clock,
  Verified,
  Crown,
  Heart,
  MessageCircle,
  Calendar,
  Eye,
  Users,
  Camera,
  Video,
  DollarSign,
  Instagram,
  Twitter,
  CheckCircle,
  TrendingUp,
  BarChart3,
} from "lucide-react"
import type { UnifiedModel, ModelReview } from "@/types/unified-profile"

interface UnifiedModelProfileProps {
  modelId: string
  viewerType: "client" | "model" | "admin"
}

// Mock data para demonstração
const mockModel: UnifiedModel = {
  id: "1",
  personalInfo: {
    artisticName: "Isabella Rossi",
    age: 25,
    dateOfBirth: "1999-03-15",
    nationality: "Brasileira",
    languages: ["Português", "Inglês", "Espanhol", "Francês"],
    location: {
      country: "Brasil",
      state: "São Paulo",
      city: "São Paulo",
      neighborhood: "Jardins",
    },
  },
  appearance: {
    height: "1.68m",
    measurements: "90-60-90",
    bodyType: "Atlética",
    hairColor: "Castanho",
    eyeColor: "Verde",
    ethnicity: "Latina",
    tattoos: false,
    piercings: false,
  },
  media: {
    profilePhoto: "/placeholder.svg?height=400&width=400",
    coverPhoto: "/placeholder.svg?height=300&width=800",
    gallery: [
      {
        id: "1",
        url: "/placeholder.svg?height=400&width=300",
        type: "photo",
        title: "Foto Profissional",
        isPublic: true,
        isPremium: false,
        uploadDate: "2024-01-15",
      },
    ],
    verificationPhotos: [],
  },
  verification: {
    identityVerified: true,
    ageVerified: true,
    addressVerified: true,
    phoneVerified: true,
    emailVerified: true,
    healthCertified: true,
    backgroundCheck: true,
    verificationLevel: "premium",
  },
  platforms: {
    luxuryEscort: {
      active: true,
      services: ["Jantar", "Eventos", "Viagens", "Companhia"],
      rates: {
        hourly: 800,
        overnight: 3000,
        weekend: 8000,
        travel: 1200,
        events: 1500,
      },
      availability: {
        schedule: {
          monday: { start: "18:00", end: "02:00", available: true },
          tuesday: { start: "18:00", end: "02:00", available: true },
          wednesday: { start: "18:00", end: "02:00", available: false },
          thursday: { start: "18:00", end: "02:00", available: true },
          friday: { start: "18:00", end: "03:00", available: true },
          saturday: { start: "18:00", end: "03:00", available: true },
          sunday: { start: "18:00", end: "01:00", available: true },
        },
        timezone: "America/Sao_Paulo",
        advanceNotice: 24,
        minimumBooking: 2,
      },
      preferences: {
        clientele: ["Executivos", "Empresários"],
        locations: ["Hotel", "Residência", "Eventos"],
        outcall: true,
        incall: true,
        travel: true,
        discretionLevel: "high",
      },
      policies: {
        cancellation: "24h de antecedência",
        deposit: 30,
        screening: true,
        references: true,
        paymentMethods: ["PIX", "Dinheiro", "Cartão"],
      },
    },
    contentCreator: {
      active: true,
      username: "isabella_goddess",
      categories: ["Sensual", "Artístico", "Fetiche"],
      tags: ["Morena", "Tatuada", "Alternativa"],
      subscription: {
        monthly: 29.99,
        yearly: 299.99,
        lifetime: 999.99,
      },
      customContent: {
        enabled: true,
        basePrice: 50,
        deliveryTime: "24-48h",
      },
      tips: {
        enabled: true,
        minimum: 5,
        suggested: [10, 25, 50, 100],
      },
      liveShows: {
        enabled: true,
        pricePerMinute: 3.99,
        minimumDuration: 10,
      },
      messaging: {
        enabled: true,
        pricePerMessage: 2.99,
        responseTime: "1-2h",
      },
    },
    spicyTube: {
      active: true,
      channelName: "Isabella Channel",
      monetization: {
        adsEnabled: true,
        subscriptionRequired: false,
        tipJar: true,
        premiumContent: true,
      },
      streaming: {
        equipment: {
          camera: "Canon EOS R6",
          microphone: "Rode VideoMic",
          lighting: "Softbox LED",
          software: "OBS Studio",
        },
        schedule: {},
        categories: ["Lifestyle", "Fashion", "Adult"],
      },
    },
  },
  stats: {
    totalViews: 234567,
    totalLikes: 45678,
    totalFollowers: 15420,
    totalEarnings: 125000,
    averageRating: 4.9,
    totalReviews: 127,
    responseRate: 98,
    responseTime: "< 1h",
    completionRate: 99,
    repeatClientRate: 85,
    joinDate: "2023-01-15",
    lastActive: "Online agora",
    profileViews: 89234,
    profileLikes: 12456,
  },
  account: {
    email: "isabella@example.com",
    phone: "+5511999999999",
    socialMedia: {
      instagram: "@isabella_luxury",
      twitter: "@isabella_goddess",
    },
    notifications: {
      email: true,
      sms: true,
      push: true,
      marketing: false,
    },
    privacy: {
      showLocation: true,
      showAge: true,
      showOnlineStatus: true,
      allowMessages: true,
      requireVerification: true,
    },
    safety: {
      blockedUsers: [],
      reportedUsers: [],
      emergencyContacts: [],
      safetyProtocols: [],
    },
  },
  financial: {
    earnings: {
      total: 125000,
      thisMonth: 8920,
      lastMonth: 7650,
      byPlatform: {
        luxuryEscort: 75000,
        contentCreator: 35000,
        spicyTube: 15000,
      },
    },
    payouts: {
      method: "PIX",
      frequency: "weekly",
      minimum: 100,
      nextPayout: "2024-01-22",
      pixKey: "isabella@example.com",
    },
    taxes: {
      invoiceRequired: false,
    },
  },
}

const mockReviews: ModelReview[] = [
  {
    id: "1",
    modelId: "1",
    clientId: "client1",
    clientName: "João S.",
    platform: "luxuryEscort",
    serviceType: "Jantar",
    rating: 5,
    title: "Experiência excepcional",
    comment: "Isabella é uma pessoa incrível, muito educada e elegante. Jantar foi perfeito!",
    pros: ["Pontualidade", "Elegância", "Conversação"],
    cons: [],
    wouldRecommend: true,
    isVerified: true,
    date: "2024-01-10",
    helpful: 12,
    reported: false,
  },
  {
    id: "2",
    modelId: "1",
    clientId: "client2",
    clientName: "Carlos M.",
    platform: "contentCreator",
    serviceType: "Conteúdo Personalizado",
    rating: 5,
    title: "Conteúdo de alta qualidade",
    comment: "Conteúdo personalizado entregue rapidamente e com excelente qualidade.",
    pros: ["Qualidade", "Rapidez", "Criatividade"],
    cons: [],
    wouldRecommend: true,
    isVerified: true,
    date: "2024-01-08",
    helpful: 8,
    reported: false,
  },
]

export function UnifiedModelProfile({ modelId, viewerType }: UnifiedModelProfileProps) {
  const [model, setModel] = useState<UnifiedModel>(mockModel)
  const [reviews, setReviews] = useState<ModelReview[]>(mockReviews)
  const [activeTab, setActiveTab] = useState("overview")
  const [isFollowing, setIsFollowing] = useState(false)

  const isOwner = viewerType === "model"
  const isClient = viewerType === "client"

  return (
    <div className="min-h-screen bg-dark-950">
      {/* Cover Photo */}
      <div className="relative h-64 md:h-80">
        <img src={model.media.coverPhoto || "/placeholder.svg"} alt="Cover" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Profile Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-6">
              {/* Avatar */}
              <div className="relative">
                <Avatar className="w-32 h-32 border-4 border-white">
                  <AvatarImage src={model.media.profilePhoto || "/placeholder.svg"} />
                  <AvatarFallback>{model.personalInfo.artisticName[0]}</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>
              </div>

              {/* Basic Info */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-white">{model.personalInfo.artisticName}</h1>
                  <div className="flex gap-2">
                    {model.verification.identityVerified && (
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                        <Verified className="h-3 w-3 mr-1" />
                        Verificada
                      </Badge>
                    )}
                    {model.verification.verificationLevel === "premium" && (
                      <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30">
                        <Crown className="h-3 w-3 mr-1" />
                        Premium
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-gray-300 mb-4">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {model.personalInfo.location.neighborhood}, {model.personalInfo.location.city}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {model.stats.lastActive}
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 mr-1 text-yellow-400" />
                    {model.stats.averageRating} ({model.stats.totalReviews} avaliações)
                  </div>
                </div>

                {/* Platform Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {model.platforms.luxuryEscort.active && (
                    <Badge variant="outline" className="border-gold-500 text-gold-400">
                      <Crown className="h-3 w-3 mr-1" />
                      Acompanhante Luxo
                    </Badge>
                  )}
                  {model.platforms.contentCreator.active && (
                    <Badge variant="outline" className="border-pink-500 text-pink-400">
                      <Camera className="h-3 w-3 mr-1" />
                      Criadora +18
                    </Badge>
                  )}
                  {model.platforms.spicyTube.active && (
                    <Badge variant="outline" className="border-red-500 text-red-400">
                      <Video className="h-3 w-3 mr-1" />
                      SpicyTube
                    </Badge>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              {isClient && (
                <div className="flex gap-3">
                  <Button className="bg-primary-600 hover:bg-primary-700">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Mensagem
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Calendar className="h-4 w-4 mr-2" />
                    Contratar
                  </Button>
                  <Button
                    variant="outline"
                    className="border-gray-600 bg-transparent"
                    onClick={() => setIsFollowing(!isFollowing)}
                  >
                    <Heart className={`h-4 w-4 mr-2 ${isFollowing ? "fill-current text-red-500" : ""}`} />
                    {isFollowing ? "Seguindo" : "Seguir"}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 bg-dark-800 border-gray-700">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="services">Serviços</TabsTrigger>
            <TabsTrigger value="gallery">Galeria</TabsTrigger>
            <TabsTrigger value="reviews">Avaliações</TabsTrigger>
            <TabsTrigger value="stats">Estatísticas</TabsTrigger>
            {isOwner && <TabsTrigger value="settings">Configurações</TabsTrigger>}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Info */}
              <div className="lg:col-span-2 space-y-6">
                {/* Bio */}
                <Card className="bg-dark-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Sobre</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 leading-relaxed">
                      Acompanhante de luxo com formação superior, fluente em 4 idiomas e experiência internacional.
                      Especializada em eventos corporativos, jantares de negócios e viagens. Discreta, elegante e sempre
                      impecável. Também criadora de conteúdo artístico e sensual, com foco em fotografia boudoir e
                      vídeos personalizados de alta qualidade.
                    </p>
                  </CardContent>
                </Card>

                {/* Platform Services */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Luxury Escort */}
                  {model.platforms.luxuryEscort.active && (
                    <Card className="bg-dark-800 border-gray-700">
                      <CardHeader className="pb-3">
                        <div className="flex items-center">
                          <Crown className="h-5 w-5 text-gold-500 mr-2" />
                          <CardTitle className="text-lg text-white">Acompanhante</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-gold-400 font-bold text-xl">
                          R$ {model.platforms.luxuryEscort.rates.hourly}/h
                        </div>
                        <div className="space-y-2">
                          {model.platforms.luxuryEscort.services.slice(0, 3).map((service) => (
                            <Badge key={service} variant="secondary" className="mr-1">
                              {service}
                            </Badge>
                          ))}
                        </div>
                        <Button className="w-full bg-gold-600 hover:bg-gold-700">Ver Detalhes</Button>
                      </CardContent>
                    </Card>
                  )}

                  {/* Content Creator */}
                  {model.platforms.contentCreator.active && (
                    <Card className="bg-dark-800 border-gray-700">
                      <CardHeader className="pb-3">
                        <div className="flex items-center">
                          <Camera className="h-5 w-5 text-pink-500 mr-2" />
                          <CardTitle className="text-lg text-white">Conteúdo +18</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-pink-400 font-bold text-xl">
                          R$ {model.platforms.contentCreator.subscription.monthly}/mês
                        </div>
                        <div className="space-y-2">
                          {model.platforms.contentCreator.categories.slice(0, 3).map((category) => (
                            <Badge key={category} variant="secondary" className="mr-1">
                              {category}
                            </Badge>
                          ))}
                        </div>
                        <Button className="w-full bg-pink-600 hover:bg-pink-700">Assinar</Button>
                      </CardContent>
                    </Card>
                  )}

                  {/* SpicyTube */}
                  {model.platforms.spicyTube.active && (
                    <Card className="bg-dark-800 border-gray-700">
                      <CardHeader className="pb-3">
                        <div className="flex items-center">
                          <Video className="h-5 w-5 text-red-500 mr-2" />
                          <CardTitle className="text-lg text-white">SpicyTube</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-red-400 font-bold text-xl">Canal Ativo</div>
                        <div className="space-y-2">
                          {model.platforms.spicyTube.streaming.categories.slice(0, 3).map((category) => (
                            <Badge key={category} variant="secondary" className="mr-1">
                              {category}
                            </Badge>
                          ))}
                        </div>
                        <Button className="w-full bg-red-600 hover:bg-red-700">Assistir</Button>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Stats */}
                <Card className="bg-dark-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Estatísticas</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Seguidores:</span>
                      <span className="text-white font-semibold">{model.stats.totalFollowers.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Visualizações:</span>
                      <span className="text-white font-semibold">{model.stats.totalViews.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Taxa de Resposta:</span>
                      <span className="text-white font-semibold">{model.stats.responseRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Tempo de Resposta:</span>
                      <span className="text-white font-semibold">{model.stats.responseTime}</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Info */}
                <Card className="bg-dark-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Informações</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Idade:</span>
                      <span className="text-white">{model.personalInfo.age} anos</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Altura:</span>
                      <span className="text-white">{model.appearance.height}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Idiomas:</span>
                      <span className="text-white">{model.personalInfo.languages.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Membro desde:</span>
                      <span className="text-white">Jan 2023</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Social Media */}
                <Card className="bg-dark-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Redes Sociais</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {model.account.socialMedia.instagram && (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Instagram className="h-4 w-4 text-pink-500 mr-2" />
                          <span className="text-gray-300">Instagram</span>
                        </div>
                        <Button variant="ghost" size="sm" className="text-pink-500">
                          Seguir
                        </Button>
                      </div>
                    )}
                    {model.account.socialMedia.twitter && (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Twitter className="h-4 w-4 text-blue-500 mr-2" />
                          <span className="text-gray-300">Twitter</span>
                        </div>
                        <Button variant="ghost" size="sm" className="text-blue-500">
                          Seguir
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Services Tab */}
          <TabsContent value="services" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Luxury Escort Services */}
              {model.platforms.luxuryEscort.active && (
                <Card className="bg-dark-800 border-gray-700">
                  <CardHeader>
                    <div className="flex items-center">
                      <Crown className="h-6 w-6 text-gold-500 mr-3" />
                      <CardTitle className="text-white">Serviços de Acompanhante</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Rates */}
                    <div>
                      <h4 className="text-white font-semibold mb-3">Valores</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-dark-700 p-3 rounded-lg">
                          <div className="text-gold-400 font-bold">R$ {model.platforms.luxuryEscort.rates.hourly}</div>
                          <div className="text-gray-400 text-sm">Por hora</div>
                        </div>
                        <div className="bg-dark-700 p-3 rounded-lg">
                          <div className="text-gold-400 font-bold">
                            R$ {model.platforms.luxuryEscort.rates.overnight}
                          </div>
                          <div className="text-gray-400 text-sm">Pernoite</div>
                        </div>
                        <div className="bg-dark-700 p-3 rounded-lg">
                          <div className="text-gold-400 font-bold">R$ {model.platforms.luxuryEscort.rates.weekend}</div>
                          <div className="text-gray-400 text-sm">Fim de semana</div>
                        </div>
                        <div className="bg-dark-700 p-3 rounded-lg">
                          <div className="text-gold-400 font-bold">R$ {model.platforms.luxuryEscort.rates.events}</div>
                          <div className="text-gray-400 text-sm">Eventos</div>
                        </div>
                      </div>
                    </div>

                    {/* Services */}
                    <div>
                      <h4 className="text-white font-semibold mb-3">Serviços Oferecidos</h4>
                      <div className="flex flex-wrap gap-2">
                        {model.platforms.luxuryEscort.services.map((service) => (
                          <Badge key={service} className="bg-gold-500/20 text-gold-400 border-gold-500/30">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Policies */}
                    <div>
                      <h4 className="text-white font-semibold mb-3">Políticas</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Reserva mínima:</span>
                          <span className="text-white">
                            {model.platforms.luxuryEscort.availability.minimumBooking}h
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Antecedência:</span>
                          <span className="text-white">{model.platforms.luxuryEscort.availability.advanceNotice}h</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Depósito:</span>
                          <span className="text-white">{model.platforms.luxuryEscort.policies.deposit}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Cancelamento:</span>
                          <span className="text-white">{model.platforms.luxuryEscort.policies.cancellation}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Content Creator Services */}
              {model.platforms.contentCreator.active && (
                <Card className="bg-dark-800 border-gray-700">
                  <CardHeader>
                    <div className="flex items-center">
                      <Camera className="h-6 w-6 text-pink-500 mr-3" />
                      <CardTitle className="text-white">Criação de Conteúdo</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Subscription */}
                    <div>
                      <h4 className="text-white font-semibold mb-3">Assinatura</h4>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-dark-700 p-3 rounded-lg text-center">
                          <div className="text-pink-400 font-bold">
                            R$ {model.platforms.contentCreator.subscription.monthly}
                          </div>
                          <div className="text-gray-400 text-sm">Mensal</div>
                        </div>
                        <div className="bg-dark-700 p-3 rounded-lg text-center">
                          <div className="text-pink-400 font-bold">
                            R$ {model.platforms.contentCreator.subscription.yearly}
                          </div>
                          <div className="text-gray-400 text-sm">Anual</div>
                        </div>
                        <div className="bg-dark-700 p-3 rounded-lg text-center">
                          <div className="text-pink-400 font-bold">
                            R$ {model.platforms.contentCreator.subscription.lifetime}
                          </div>
                          <div className="text-gray-400 text-sm">Vitalício</div>
                        </div>
                      </div>
                    </div>

                    {/* Custom Content */}
                    <div>
                      <h4 className="text-white font-semibold mb-3">Conteúdo Personalizado</h4>
                      <div className="bg-dark-700 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-400">Preço base:</span>
                          <span className="text-pink-400 font-bold">
                            R$ {model.platforms.contentCreator.customContent.basePrice}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Entrega:</span>
                          <span className="text-white">
                            {model.platforms.contentCreator.customContent.deliveryTime}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Live Shows */}
                    <div>
                      <h4 className="text-white font-semibold mb-3">Shows ao Vivo</h4>
                      <div className="bg-dark-700 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-400">Por minuto:</span>
                          <span className="text-pink-400 font-bold">
                            R$ {model.platforms.contentCreator.liveShows.pricePerMinute}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Duração mínima:</span>
                          <span className="text-white">
                            {model.platforms.contentCreator.liveShows.minimumDuration} min
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Categories */}
                    <div>
                      <h4 className="text-white font-semibold mb-3">Categorias</h4>
                      <div className="flex flex-wrap gap-2">
                        {model.platforms.contentCreator.categories.map((category) => (
                          <Badge key={category} className="bg-pink-500/20 text-pink-400 border-pink-500/30">
                            {category}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Gallery Tab */}
          <TabsContent value="gallery" className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {model.media.gallery.map((item) => (
                <Card key={item.id} className="bg-dark-800 border-gray-700 overflow-hidden">
                  <div className="relative aspect-square">
                    <img
                      src={item.url || "/placeholder.svg"}
                      alt={item.title || "Gallery item"}
                      className="w-full h-full object-cover"
                    />
                    {item.isPremium && (
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30">
                          <Crown className="h-3 w-3 mr-1" />
                          Premium
                        </Badge>
                      </div>
                    )}
                    {item.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-black/50 rounded-full p-3">
                          <Video className="h-6 w-6 text-white" />
                        </div>
                      </div>
                    )}
                  </div>
                  {item.title && (
                    <CardContent className="p-3">
                      <p className="text-white text-sm font-medium">{item.title}</p>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Reviews Summary */}
              <Card className="bg-dark-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Resumo das Avaliações</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-white mb-2">{model.stats.averageRating}</div>
                    <div className="flex justify-center mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-5 w-5 ${
                            star <= Math.floor(model.stats.averageRating)
                              ? "text-yellow-400 fill-current"
                              : "text-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="text-gray-400">{model.stats.totalReviews} avaliações</div>
                  </div>

                  <div className="space-y-2">
                    {[5, 4, 3, 2, 1].map((rating) => {
                      const count = reviews.filter((r) => Math.floor(r.rating) === rating).length
                      const percentage = (count / reviews.length) * 100
                      return (
                        <div key={rating} className="flex items-center gap-2">
                          <span className="text-sm text-gray-400 w-3">{rating}</span>
                          <Star className="h-3 w-3 text-yellow-400 fill-current" />
                          <div className="flex-1 bg-gray-700 rounded-full h-2">
                            <div className="bg-yellow-400 h-2 rounded-full" style={{ width: `${percentage}%` }} />
                          </div>
                          <span className="text-sm text-gray-400 w-8">{count}</span>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Reviews List */}
              <div className="lg:col-span-3 space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id} className="bg-dark-800 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            <AvatarFallback>{review.clientName[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-white font-medium">{review.clientName}</span>
                              {review.isVerified && <CheckCircle className="h-4 w-4 text-green-500" />}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                              <span>{review.platform}</span>
                              <span>•</span>
                              <span>{review.serviceType}</span>
                              <span>•</span>
                              <span>{new Date(review.date).toLocaleDateString("pt-BR")}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${
                                star <= review.rating ? "text-yellow-400 fill-current" : "text-gray-600"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <h4 className="text-white font-semibold mb-2">{review.title}</h4>
                      <p className="text-gray-300 mb-4">{review.comment}</p>

                      {review.pros.length > 0 && (
                        <div className="mb-3">
                          <span className="text-green-400 font-medium text-sm">Pontos positivos: </span>
                          <span className="text-gray-300 text-sm">{review.pros.join(", ")}</span>
                        </div>
                      )}

                      {review.cons.length > 0 && (
                        <div className="mb-3">
                          <span className="text-red-400 font-medium text-sm">Pontos negativos: </span>
                          <span className="text-gray-300 text-sm">{review.cons.join(", ")}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-4">
                          <span className="text-gray-400">{review.helpful} pessoas acharam útil</span>
                          {review.wouldRecommend && <span className="text-green-400">Recomendaria</span>}
                        </div>
                        <Button variant="ghost" size="sm" className="text-gray-400">
                          Útil
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Stats Tab */}
          <TabsContent value="stats" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Overview Stats */}
              <Card className="bg-dark-800 border-gray-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center">
                    <Eye className="h-5 w-5 mr-2" />
                    Visualizações
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white mb-2">{model.stats.totalViews.toLocaleString()}</div>
                  <div className="text-green-400 text-sm flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +12% este mês
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-dark-800 border-gray-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Seguidores
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white mb-2">
                    {model.stats.totalFollowers.toLocaleString()}
                  </div>
                  <div className="text-green-400 text-sm flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +8% este mês
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-dark-800 border-gray-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center">
                    <DollarSign className="h-5 w-5 mr-2" />
                    Ganhos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white mb-2">
                    R$ {model.financial.earnings.thisMonth.toLocaleString()}
                  </div>
                  <div className="text-green-400 text-sm flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +16% este mês
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-dark-800 border-gray-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center">
                    <Star className="h-5 w-5 mr-2" />
                    Avaliação
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white mb-2">{model.stats.averageRating}</div>
                  <div className="text-gray-400 text-sm">{model.stats.totalReviews} avaliações</div>
                </CardContent>
              </Card>
            </div>

            {/* Platform Breakdown */}
            <Card className="bg-dark-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Ganhos por Plataforma
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Crown className="h-4 w-4 text-gold-500 mr-2" />
                      <span className="text-white">Acompanhante Luxo</span>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-semibold">
                        R$ {model.financial.earnings.byPlatform.luxuryEscort.toLocaleString()}
                      </div>
                      <div className="text-gray-400 text-sm">60% do total</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Camera className="h-4 w-4 text-pink-500 mr-2" />
                      <span className="text-white">Criadora +18</span>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-semibold">
                        R$ {model.financial.earnings.byPlatform.contentCreator.toLocaleString()}
                      </div>
                      <div className="text-gray-400 text-sm">28% do total</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Video className="h-4 w-4 text-red-500 mr-2" />
                      <span className="text-white">SpicyTube</span>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-semibold">
                        R$ {model.financial.earnings.byPlatform.spicyTube.toLocaleString()}
                      </div>
                      <div className="text-gray-400 text-sm">12% do total</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab (Only for model owners) */}
          {isOwner && (
            <TabsContent value="settings" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-dark-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Configurações de Perfil</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button className="w-full">Editar Informações Básicas</Button>
                    <Button className="w-full">Gerenciar Galeria</Button>
                    <Button className="w-full">Configurar Preços</Button>
                    <Button className="w-full">Definir Disponibilidade</Button>
                  </CardContent>
                </Card>

                <Card className="bg-dark-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Configurações de Privacidade</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button className="w-full">Gerenciar Bloqueios</Button>
                    <Button className="w-full">Configurar Notificações</Button>
                    <Button className="w-full">Definir Privacidade</Button>
                    <Button className="w-full">Configurar Segurança</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  )
}
