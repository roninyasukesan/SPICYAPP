"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Eye, Heart, Shield, MessageCircle, Loader2 } from "lucide-react"
import { LocationDisplay } from "@/components/location-display"
import { modelApi } from "@/lib/api"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

interface ModelProfile {
  id: string
  artistic_name: string
  bio: string
  location_state: string
  location_city: string
  location_neighborhood: string
  price_range: string
  rating: number
  review_count: number
  is_online: boolean
  users: {
    is_verified: boolean
    is_premium: boolean
  }
  model_photos: Array<{
    photo_url: string
    is_primary: boolean
    order_index: number
  }>
}

export function SearchResults() {
  const [profiles, setProfiles] = useState<ModelProfile[]>([])
  const [loading, setLoading] = useState(true)
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const { isAuthenticated, user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    loadProfiles()
  }, [])

  const loadProfiles = async () => {
    try {
      setLoading(true)
      const data = await modelApi.getProfiles({ limit: 20 })
      setProfiles(data || [])
    } catch (error) {
      console.error("Error loading profiles:", error)
      toast.error("Erro ao carregar perfis")
    } finally {
      setLoading(false)
    }
  }

  const handleViewProfile = (profileId: string) => {
    router.push(`/perfil/${profileId}`)
  }

  const handleSendMessage = (profileId: string) => {
    if (!isAuthenticated) {
      toast.error("Faça login para enviar mensagens")
      return
    }
    router.push(`/social/messages?user=${profileId}`)
  }

  const handleToggleFavorite = (profileId: string) => {
    if (!isAuthenticated) {
      toast.error("Faça login para adicionar aos favoritos")
      return
    }

    const newFavorites = new Set(favorites)
    if (favorites.has(profileId)) {
      newFavorites.delete(profileId)
      toast.success("Removido dos favoritos")
    } else {
      newFavorites.add(profileId)
      toast.success("Adicionado aos favoritos")
    }
    setFavorites(newFavorites)
  }

  const getLocationId = (profile: ModelProfile) => {
    return `${profile.location_state}-${profile.location_city.toUpperCase().replace(/\s+/g, "_")}-${profile.location_neighborhood.toUpperCase().replace(/\s+/g, "_")}`
  }

  const getPrimaryPhoto = (photos: ModelProfile["model_photos"]) => {
    const primary = photos.find((p) => p.is_primary)
    return primary?.photo_url || photos[0]?.photo_url || "/placeholder.svg?height=300&width=200"
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
        <span className="ml-2 text-gray-400">Carregando perfis...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <h1 className="font-playfair text-3xl font-bold text-white">Resultados da Busca</h1>
        <span className="text-gray-400">{profiles.length} perfis encontrados</span>
      </div>

      {/* Sort Options */}
      <div className="flex items-center space-x-4">
        <span className="text-gray-400 text-sm">Ordenar por:</span>
        <select className="bg-dark-700 border border-gray-600 rounded px-3 py-1 text-white text-sm">
          <option>Mais relevantes</option>
          <option>Menor preço</option>
          <option>Maior preço</option>
          <option>Melhor avaliação</option>
          <option>Online agora</option>
        </select>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {profiles.map((profile) => (
          <Card key={profile.id} className="bg-dark-800/50 border-gray-700 card-hover">
            <CardContent className="p-0">
              <div className="flex">
                {/* Image */}
                <div
                  className="relative w-48 h-64 flex-shrink-0 cursor-pointer"
                  onClick={() => handleViewProfile(profile.id)}
                >
                  {isAuthenticated ? (
                    <img
                      src={getPrimaryPhoto(profile.model_photos) || "/placeholder.svg"}
                      alt={profile.artistic_name}
                      className="w-full h-full object-cover rounded-l-lg"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 blur-content flex items-center justify-center rounded-l-lg">
                      <div className="text-center">
                        <Eye className="h-6 w-6 text-gray-500 mx-auto mb-2" />
                        <span className="text-gray-500 text-sm">Faça login</span>
                        <span className="block text-gray-500 text-xs">para ver fotos</span>
                      </div>
                    </div>
                  )}

                  {/* Status Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    {profile.users.is_premium && (
                      <Badge className="bg-gold-500 text-black font-semibold text-xs">
                        <Shield className="h-3 w-3 mr-1" />
                        VIP
                      </Badge>
                    )}
                    {profile.is_online && <Badge className="bg-green-500 text-white text-xs">Online</Badge>}
                    {profile.users.is_verified && <Badge className="bg-blue-500 text-white text-xs">Verificado</Badge>}
                  </div>

                  {/* Heart Icon */}
                  <Button
                    size="sm"
                    variant="ghost"
                    className={`absolute top-3 right-3 h-7 w-7 p-0 bg-black/50 hover:bg-black/70 ${
                      favorites.has(profile.id) ? "text-red-500" : "text-white"
                    }`}
                    onClick={(e) => {
                      e.stopPropagation()
                      handleToggleFavorite(profile.id)
                    }}
                  >
                    <Heart className={`h-3 w-3 ${favorites.has(profile.id) ? "fill-current" : ""}`} />
                  </Button>
                </div>

                {/* Content */}
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-xl text-white mb-1">{profile.artistic_name}</h3>
                      <LocationDisplay locationId={getLocationId(profile)} className="text-sm mb-2" />
                      <div className="flex items-center text-gold-500 text-sm">
                        <Star className="h-4 w-4 fill-current mr-1" />
                        <span>{profile.rating.toFixed(1)}</span>
                        <span className="text-gray-400 ml-1">({profile.review_count} avaliações)</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-primary-500 font-bold text-lg">{profile.price_range}</div>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">{profile.bio}</p>

                  <div className="flex items-center space-x-3">
                    <Button
                      size="sm"
                      className="bg-primary-600 hover:bg-primary-700 flex-1"
                      onClick={() => handleViewProfile(profile.id)}
                    >
                      Ver Perfil Completo
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white bg-transparent"
                      onClick={() => handleSendMessage(profile.id)}
                    >
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {profiles.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">Nenhum perfil encontrado</div>
          <Button onClick={loadProfiles} variant="outline" className="border-gray-600 bg-transparent">
            Tentar novamente
          </Button>
        </div>
      )}

      {/* Load More */}
      {profiles.length > 0 && (
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            className="border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white bg-transparent"
            onClick={loadProfiles}
          >
            Carregar Mais Resultados
          </Button>
        </div>
      )}
    </div>
  )
}
