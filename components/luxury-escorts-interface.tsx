"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import {
  Search,
  Filter,
  MapPin,
  Star,
  Crown,
  Shield,
  MessageCircle,
  Heart,
  Phone,
  Calendar,
  Clock,
  Verified,
  Diamond,
  Award,
} from "lucide-react"
import type { LuxuryEscort, EscortFilters } from "@/types/luxury-escorts"

// Mock data para demonstração
const mockEscorts: LuxuryEscort[] = [
  {
    id: "1",
    name: "Isabella Luxe",
    age: 25,
    location: { city: "São Paulo", state: "SP", country: "Brasil" },
    avatar: "/placeholder.svg?height=400&width=300",
    photos: [
      "/placeholder.svg?height=600&width=400",
      "/placeholder.svg?height=600&width=400",
      "/placeholder.svg?height=600&width=400",
    ],
    bio: "Acompanhante de luxo internacional. Formada em administração, fluente em 4 idiomas. Especialista em eventos corporativos e jantares de negócios.",
    services: ["Jantar", "Eventos", "Viagens", "Companhia Social"],
    specialties: ["Executiva", "Internacional", "Eventos VIP", "Viagens de Negócios"],
    languages: ["Português", "Inglês", "Francês", "Espanhol"],
    education: "Superior Completo",
    verified: true,
    premium: true,
    vip: true,
    rating: 4.9,
    reviews: 127,
    hourlyRate: 800,
    availability: {
      monday: { start: "18:00", end: "02:00", available: true },
      tuesday: { start: "18:00", end: "02:00", available: true },
      wednesday: { start: "18:00", end: "02:00", available: false },
      thursday: { start: "18:00", end: "02:00", available: true },
      friday: { start: "16:00", end: "04:00", available: true },
      saturday: { start: "14:00", end: "04:00", available: true },
      sunday: { start: "18:00", end: "02:00", available: true },
    },
    contact: {
      whatsapp: "+5511999999999",
      telegram: "@isabella_luxe",
      email: "contato@isabellaluxe.com",
    },
    preferences: {
      minimumBooking: 2,
      advanceNotice: 24,
      outcallOnly: false,
      incallAvailable: true,
      travelAvailable: true,
    },
    rates: {
      hourly: 800,
      overnight: 3500,
      weekend: 8000,
      travel: 15000,
    },
    physicalAttributes: {
      height: "1.70m",
      weight: "55kg",
      measurements: "90-60-90",
      hairColor: "Castanho",
      eyeColor: "Verdes",
      ethnicity: "Brasileira",
    },
    lastActive: "Online agora",
    joinedDate: "2023-01-15",
    responseTime: "Menos de 1 hora",
    bookingSuccess: 98,
  },
  {
    id: "2",
    name: "Valentina Elite",
    age: 28,
    location: { city: "Rio de Janeiro", state: "RJ", country: "Brasil" },
    avatar: "/placeholder.svg?height=400&width=300",
    photos: [
      "/placeholder.svg?height=600&width=400",
      "/placeholder.svg?height=600&width=400",
      "/placeholder.svg?height=600&width=400",
    ],
    bio: "Modelo internacional e acompanhante de elite. Especialista em eventos de alto padrão e viagens internacionais. Discrição e elegância garantidas.",
    services: ["Modelagem", "Eventos de Gala", "Viagens Internacionais", "Companhia Executiva"],
    specialties: ["Modelo", "Elite", "Internacional", "Gala"],
    languages: ["Português", "Inglês", "Italiano"],
    education: "Pós-graduação",
    verified: true,
    premium: true,
    vip: true,
    rating: 4.8,
    reviews: 89,
    hourlyRate: 1200,
    availability: {
      monday: { start: "19:00", end: "01:00", available: true },
      tuesday: { start: "19:00", end: "01:00", available: false },
      wednesday: { start: "19:00", end: "01:00", available: true },
      thursday: { start: "19:00", end: "01:00", available: true },
      friday: { start: "17:00", end: "03:00", available: true },
      saturday: { start: "15:00", end: "03:00", available: true },
      sunday: { start: "19:00", end: "01:00", available: false },
    },
    contact: {
      whatsapp: "+5521888888888",
      telegram: "@valentina_elite",
      email: "booking@valentinaelite.com",
    },
    preferences: {
      minimumBooking: 3,
      advanceNotice: 48,
      outcallOnly: false,
      incallAvailable: true,
      travelAvailable: true,
    },
    rates: {
      hourly: 1200,
      overnight: 5000,
      weekend: 12000,
      travel: 25000,
    },
    physicalAttributes: {
      height: "1.75m",
      weight: "58kg",
      measurements: "92-62-92",
      hairColor: "Loiro",
      eyeColor: "Azuis",
      ethnicity: "Brasileira",
    },
    lastActive: "2 horas atrás",
    joinedDate: "2022-08-20",
    responseTime: "1-2 horas",
    bookingSuccess: 95,
  },
]

export function LuxuryEscortsInterface() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filters, setFilters] = useState<EscortFilters>({})
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)

  const filteredEscorts = useMemo(() => {
    return mockEscorts.filter((escort) => {
      if (
        searchTerm &&
        !escort.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !escort.location.city.toLowerCase().includes(searchTerm.toLowerCase())
      ) {
        return false
      }

      if (filters.verified && !escort.verified) return false
      if (filters.premium && !escort.premium) return false
      if (filters.vip && !escort.vip) return false
      if (filters.minRating && escort.rating < filters.minRating) return false
      if (filters.maxRate && escort.hourlyRate > filters.maxRate) return false
      if (filters.minRate && escort.hourlyRate < filters.minRate) return false
      if (filters.city && escort.location.city !== filters.city) return false

      return true
    })
  }, [searchTerm, filters])

  return (
    <div className="min-h-screen bg-dark-950">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-dark-900 via-dark-800 to-dark-900">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-600/20 to-purple-500/20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Crown className="h-12 w-12 text-gold-500 mr-4" />
              <h1 className="text-5xl font-bold gradient-text">Acompanhantes de Luxo</h1>
            </div>
            <p className="text-xl text-gray-300 mb-8">
              Encontre acompanhantes de elite verificadas para eventos exclusivos
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30">
                <Shield className="h-4 w-4 mr-1" />
                100% Verificadas
              </Badge>
              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                <Diamond className="h-4 w-4 mr-1" />
                Elite Premium
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                <Award className="h-4 w-4 mr-1" />
                Discrição Total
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
                placeholder="Buscar por nome ou cidade..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-dark-800 border-gray-700 text-white"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="border-gray-700 bg-transparent"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="h-4 w-4 mr-2" />
                Filtros Avançados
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

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 p-6 bg-dark-800 rounded-lg border border-gray-700">
              <h3 className="text-white font-semibold mb-4">Filtros Avançados</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="text-gray-300 text-sm mb-2 block">Cidade</label>
                  <Select onValueChange={(value) => setFilters({ ...filters, city: value })}>
                    <SelectTrigger className="bg-dark-700 border-gray-600">
                      <SelectValue placeholder="Selecione a cidade" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="São Paulo">São Paulo</SelectItem>
                      <SelectItem value="Rio de Janeiro">Rio de Janeiro</SelectItem>
                      <SelectItem value="Brasília">Brasília</SelectItem>
                      <SelectItem value="Belo Horizonte">Belo Horizonte</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-gray-300 text-sm mb-2 block">Avaliação Mínima</label>
                  <Select onValueChange={(value) => setFilters({ ...filters, minRating: Number.parseFloat(value) })}>
                    <SelectTrigger className="bg-dark-700 border-gray-600">
                      <SelectValue placeholder="Avaliação" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="4.0">4.0+ estrelas</SelectItem>
                      <SelectItem value="4.5">4.5+ estrelas</SelectItem>
                      <SelectItem value="4.8">4.8+ estrelas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-gray-300 text-sm mb-2 block">Valor por Hora (R$)</label>
                  <div className="space-y-2">
                    <Slider
                      value={[filters.minRate || 0, filters.maxRate || 2000]}
                      onValueChange={([min, max]) => setFilters({ ...filters, minRate: min, maxRate: max })}
                      max={2000}
                      step={100}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>R$ {filters.minRate || 0}</span>
                      <span>R$ {filters.maxRate || 2000}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-gray-300 text-sm mb-2 block">Categoria</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={filters.verified || false}
                        onChange={(e) => setFilters({ ...filters, verified: e.target.checked })}
                        className="mr-2"
                      />
                      <span className="text-gray-300 text-sm">Verificadas</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={filters.premium || false}
                        onChange={(e) => setFilters({ ...filters, premium: e.target.checked })}
                        className="mr-2"
                      />
                      <span className="text-gray-300 text-sm">Premium</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={filters.vip || false}
                        onChange={(e) => setFilters({ ...filters, vip: e.target.checked })}
                        className="mr-2"
                      />
                      <span className="text-gray-300 text-sm">VIP</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">{filteredEscorts.length} Acompanhantes Disponíveis</h2>
            <p className="text-gray-400">Todas verificadas e de alto padrão</p>
          </div>

          <div
            className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}
          >
            {filteredEscorts.map((escort) => (
              <Card key={escort.id} className="bg-dark-800 border-gray-700 overflow-hidden card-hover">
                <div className="relative">
                  <img
                    src={escort.avatar || "/placeholder.svg"}
                    alt={escort.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {escort.verified && (
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                        <Verified className="h-3 w-3 mr-1" />
                        Verificada
                      </Badge>
                    )}
                    {escort.vip && (
                      <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30">
                        <Crown className="h-3 w-3 mr-1" />
                        VIP
                      </Badge>
                    )}
                    {escort.premium && (
                      <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                        <Diamond className="h-3 w-3 mr-1" />
                        Premium
                      </Badge>
                    )}
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 flex items-center">
                      <Star className="h-3 w-3 text-yellow-400 mr-1" />
                      <span className="text-white text-sm">{escort.rating}</span>
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <div className="bg-black/70 backdrop-blur-sm rounded-lg px-2 py-1">
                      <span className="text-white text-sm">{escort.lastActive}</span>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-white font-bold text-lg">{escort.name}</h3>
                      <p className="text-gray-400 text-sm">{escort.age} anos</p>
                      <div className="flex items-center text-gray-300 text-sm mt-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {escort.location.city}, {escort.location.state}
                      </div>
                    </div>

                    <p className="text-gray-300 text-sm line-clamp-2">{escort.bio}</p>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-400">
                        <Star className="h-3 w-3 mr-1" />
                        {escort.rating} ({escort.reviews} avaliações)
                      </div>
                      <div className="flex items-center text-gray-400">
                        <Clock className="h-3 w-3 mr-1" />
                        {escort.responseTime}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Valor por hora:</span>
                      <span className="text-gold-400 font-bold">R$ {escort.hourlyRate}</span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {escort.specialties.slice(0, 3).map((specialty) => (
                        <Badge key={specialty} variant="secondary" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                      {escort.specialties.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{escort.specialties.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex gap-2 pt-4">
                      <Button className="flex-1 bg-gold-600 hover:bg-gold-700">
                        <Calendar className="h-4 w-4 mr-2" />
                        Agendar
                      </Button>
                      <Button variant="outline" className="border-gray-600 bg-transparent">
                        <Phone className="h-4 w-4" />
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
