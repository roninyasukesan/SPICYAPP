"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Info, Volume2, VolumeX, Crown, Star, Eye, Clock } from "lucide-react"

interface SpicyTubeHeroProps {
  video: any
  isMuted: boolean
  setIsMuted: (muted: boolean) => void
}

export function SpicyTubeHero({ video, isMuted, setIsMuted }: SpicyTubeHeroProps) {
  const [showInfo, setShowInfo] = useState(false)

  const formatViews = (views: number) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`
    return views.toString()
  }

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Video/Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${video.thumbnail})` }}
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-2xl">
            {/* Badges */}
            <div className="flex items-center space-x-3 mb-6">
              <Badge className="bg-red-600 text-white text-sm font-semibold px-3 py-1">#1 EM ALTA</Badge>
              {video.isPremium && (
                <Badge className="bg-gold-500 text-black text-sm font-semibold px-3 py-1">
                  <Crown className="h-3 w-3 mr-1" />
                  PREMIUM
                </Badge>
              )}
              <Badge className="bg-blue-600 text-white text-sm font-semibold px-3 py-1">{video.quality}</Badge>
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">{video.title}</h1>

            {/* Stats */}
            <div className="flex items-center space-x-6 mb-6 text-white">
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <span className="text-lg font-semibold">4.8</span>
              </div>
              <div className="flex items-center space-x-2">
                <Eye className="h-5 w-5" />
                <span className="text-lg">{formatViews(video.views)} visualizações</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span className="text-lg">{video.duration}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">{video.description}</p>

            {/* Model Info */}
            <div className="flex items-center space-x-4 mb-8">
              <div
                className="w-12 h-12 rounded-full bg-cover bg-center border-2 border-white"
                style={{ backgroundImage: `url(${video.uploaderAvatar})` }}
              />
              <div>
                <div className="text-white font-semibold text-lg">{video.uploaderName}</div>
                <div className="text-gray-400">Modelo Verificada</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-4">
              <Button
                size="lg"
                className="bg-white text-black hover:bg-gray-200 font-semibold text-lg px-8 py-3 h-auto"
                onClick={() => (window.location.href = `/spicytube/watch/${video.id}`)}
              >
                <Play className="h-6 w-6 mr-3 fill-current" />
                Assistir
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-2 border-gray-400 text-white hover:border-white hover:bg-white/10 font-semibold text-lg px-8 py-3 h-auto bg-black/50"
                onClick={() => setShowInfo(!showInfo)}
              >
                <Info className="h-6 w-6 mr-3" />
                Mais Informações
              </Button>

              {video.isPremium && (
                <Button
                  size="lg"
                  className="bg-gold-600 hover:bg-gold-700 text-black font-semibold text-lg px-8 py-3 h-auto"
                >
                  <Crown className="h-6 w-6 mr-3" />
                  Comprar - R$ {video.price}
                </Button>
              )}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {video.tags.slice(0, 4).map((tag: string) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="border-gray-500 text-gray-300 bg-black/30 hover:bg-white/10 cursor-pointer"
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Audio Control */}
      <div className="absolute bottom-8 right-8">
        <Button
          variant="outline"
          size="sm"
          className="border-gray-400 text-white hover:border-white hover:bg-white/10 bg-black/50 rounded-full w-12 h-12 p-0"
          onClick={() => setIsMuted(!isMuted)}
        >
          {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </Button>
      </div>

      {/* Age Rating */}
      <div className="absolute top-24 right-8">
        <Badge className="bg-red-600 text-white text-lg font-bold px-4 py-2">+18</Badge>
      </div>
    </div>
  )
}
