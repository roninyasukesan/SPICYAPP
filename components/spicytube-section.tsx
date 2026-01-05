"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Video, Users, Crown, TrendingUp, Zap, Star, Eye } from "lucide-react"
import { mockVideos } from "@/data/videos"
import { mockVideoRooms } from "@/data/video-chat"

export function SpicyTubeSection() {
  const featuredVideo = mockVideos[0]
  const trendingVideos = mockVideos.slice(0, 4)
  const liveRooms = mockVideoRooms.filter((room) => room.isLive).slice(0, 4)

  const formatViews = (views: number) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`
    return views.toString()
  }

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="relative">
              <Play className="h-16 w-16 text-primary-500" />
              <Video className="h-8 w-8 text-gold-500 absolute -top-2 -right-2" />
            </div>
          </div>
          <h2 className="font-playfair text-5xl font-bold mb-6 gradient-text">SpicyTube</h2>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto">
            A experiência definitiva em entretenimento adulto - Vídeos premium e transmissões ao vivo
          </p>
        </div>

        {/* Featured Hero */}
        <div className="mb-16">
          <Card className="bg-transparent border-none overflow-hidden">
            <CardContent className="p-0">
              <div className="relative h-96 rounded-2xl overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${featuredVideo.thumbnail})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />

                <div className="absolute inset-0 flex items-center">
                  <div className="max-w-2xl p-8 md:p-12">
                    <div className="flex items-center space-x-3 mb-4">
                      <Badge className="bg-red-600 text-white font-semibold">#1 EM ALTA</Badge>
                      {featuredVideo.isPremium && (
                        <Badge className="bg-gold-500 text-black font-semibold">
                          <Crown className="h-3 w-3 mr-1" />
                          PREMIUM
                        </Badge>
                      )}
                    </div>

                    <h3 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                      {featuredVideo.title}
                    </h3>

                    <div className="flex items-center space-x-6 mb-4 text-white">
                      <div className="flex items-center space-x-2">
                        <Star className="h-5 w-5 text-yellow-500 fill-current" />
                        <span className="font-semibold">4.8</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Eye className="h-5 w-5" />
                        <span>{formatViews(featuredVideo.views)}</span>
                      </div>
                    </div>

                    <p className="text-gray-300 text-lg mb-6 line-clamp-2">{featuredVideo.description}</p>

                    <div className="flex items-center space-x-4">
                      <Button
                        size="lg"
                        className="bg-white text-black hover:bg-gray-200 font-semibold"
                        onClick={() => (window.location.href = `/spicytube/watch/${featuredVideo.id}`)}
                      >
                        <Play className="h-5 w-5 mr-2 fill-current" />
                        Assistir Agora
                      </Button>
                      <Button
                        size="lg"
                        variant="outline"
                        className="border-gray-400 text-white hover:bg-white/10 bg-transparent"
                        onClick={() => (window.location.href = "/spicytube")}
                      >
                        Explorar SpicyTube
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content Rows */}
        <div className="space-y-12">
          {/* Trending Videos */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-6 w-6 text-primary-500" />
                <h3 className="text-2xl font-bold text-white">Vídeos em Alta</h3>
              </div>
              <Button
                variant="outline"
                onClick={() => (window.location.href = "/spicytube")}
                className="border-gray-600 text-gray-300 hover:bg-white/10"
              >
                Ver Todos
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {trendingVideos.map((video, index) => (
                <Card
                  key={video.id}
                  className="bg-transparent border-none overflow-hidden group cursor-pointer"
                  onClick={() => (window.location.href = `/spicytube/watch/${video.id}`)}
                >
                  <CardContent className="p-0">
                    <div className="relative h-48 overflow-hidden rounded-lg">
                      <div
                        className="w-full h-full bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundImage: `url(${video.thumbnail})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

                      {/* Ranking */}
                      <div className="absolute top-3 left-3">
                        <div className="text-4xl font-black text-white" style={{ WebkitTextStroke: "1px black" }}>
                          {index + 1}
                        </div>
                      </div>

                      {/* Badges */}
                      <div className="absolute top-3 right-3">
                        {video.isPremium && (
                          <Badge className="bg-gold-500 text-black text-xs">
                            <Crown className="h-3 w-3 mr-1" />
                            PREMIUM
                          </Badge>
                        )}
                      </div>

                      {/* Duration */}
                      <div className="absolute bottom-3 right-3">
                        <Badge className="bg-black/80 text-white text-xs">{video.duration}</Badge>
                      </div>

                      {/* Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="lg" className="bg-white/90 hover:bg-white text-black rounded-full w-12 h-12 p-0">
                          <Play className="h-6 w-6 fill-current" />
                        </Button>
                      </div>
                    </div>

                    <div className="p-4">
                      <h4 className="text-white font-semibold line-clamp-2 mb-2">{video.title}</h4>
                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <span>{video.uploaderName}</span>
                        <span>•</span>
                        <span>{formatViews(video.views)} views</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Live Streams */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-3">
                <Video className="h-6 w-6 text-red-500" />
                <h3 className="text-2xl font-bold text-white">Transmissões ao Vivo</h3>
                <Badge className="bg-red-500 text-white animate-pulse">{liveRooms.length} LIVE</Badge>
              </div>
              <Button
                variant="outline"
                onClick={() => (window.location.href = "/spicytube")}
                className="border-gray-600 text-gray-300 hover:bg-white/10"
              >
                Ver Todas
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {liveRooms.map((room) => (
                <Card
                  key={room.id}
                  className="bg-transparent border-none overflow-hidden group cursor-pointer"
                  onClick={() => (window.location.href = `/spicytube/live/${room.id}`)}
                >
                  <CardContent className="p-0">
                    <div className="relative h-48 overflow-hidden rounded-lg">
                      <div
                        className="w-full h-full bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundImage: `url(${room.thumbnail})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

                      {/* Live Badge */}
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-red-500 text-white animate-pulse font-bold">
                          <Eye className="h-3 w-3 mr-1" />
                          AO VIVO
                        </Badge>
                      </div>

                      {/* VIP Badge */}
                      {room.isPrivate && (
                        <div className="absolute top-3 right-3">
                          <Badge className="bg-gold-500 text-black">
                            <Crown className="h-3 w-3 mr-1" />
                            VIP
                          </Badge>
                        </div>
                      )}

                      {/* Viewers */}
                      <div className="absolute bottom-3 left-3">
                        <Badge className="bg-black/80 text-white text-xs">
                          <Users className="h-3 w-3 mr-1" />
                          {room.viewers}
                        </Badge>
                      </div>

                      {/* Price */}
                      {room.price && (
                        <div className="absolute bottom-3 right-3">
                          <Badge className="bg-green-600 text-white text-xs">R$ {room.price}/min</Badge>
                        </div>
                      )}

                      {/* Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          size="lg"
                          className="bg-red-600/90 hover:bg-red-700 text-white rounded-full w-12 h-12 p-0"
                        >
                          <Video className="h-6 w-6" />
                        </Button>
                      </div>
                    </div>

                    <div className="p-4">
                      <h4 className="text-white font-semibold line-clamp-2 mb-2">{room.name}</h4>
                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <span>{room.hostName}</span>
                        <span>•</span>
                        <span>{room.viewers} assistindo</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20">
          <Card className="bg-gradient-to-r from-primary-600/20 to-gold-600/20 border-primary-500/50">
            <CardContent className="p-12 text-center">
              <div className="space-y-8">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-4">Entre no SpicyTube</h3>
                  <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                    Descubra milhares de vídeos premium, transmissões ao vivo exclusivas e conecte-se com suas modelos
                    favoritas
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Button
                    size="lg"
                    onClick={() => (window.location.href = "/spicytube")}
                    className="bg-primary-600 hover:bg-primary-700 text-lg px-8 py-4 h-auto"
                  >
                    <Play className="h-6 w-6 mr-3" />
                    Explorar SpicyTube
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => (window.location.href = "/spicytube/go-live")}
                    className="border-red-500 text-red-400 hover:bg-red-500 hover:text-white text-lg px-8 py-4 h-auto"
                  >
                    <Zap className="h-6 w-6 mr-3" />
                    Transmitir ao Vivo
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
