"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Clock, Eye, ThumbsUp, Crown, Verified } from "lucide-react"
import { mockVideos } from "@/data/videos"

export function VideosSection() {
  const featuredVideos = mockVideos.slice(0, 6)

  const formatViews = (views: number) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`
    return views.toString()
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))

    if (diffInDays === 0) return "Hoje"
    if (diffInDays === 1) return "Ontem"
    if (diffInDays < 7) return `${diffInDays} dias atrás`
    return `${Math.floor(diffInDays / 7)} semanas atrás`
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold mb-4 gradient-text">Vídeos Premium</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Conteúdo exclusivo e gratuito das nossas modelos mais populares
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-dark-800/50 border-gray-700 text-center">
            <CardContent className="p-6">
              <Play className="h-12 w-12 text-primary-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-white mb-2">{mockVideos.length}</div>
              <div className="text-gray-400">Vídeos Disponíveis</div>
            </CardContent>
          </Card>

          <Card className="bg-dark-800/50 border-gray-700 text-center">
            <CardContent className="p-6">
              <Eye className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-white mb-2">
                {formatViews(mockVideos.reduce((acc, video) => acc + video.views, 0))}
              </div>
              <div className="text-gray-400">Visualizações Totais</div>
            </CardContent>
          </Card>

          <Card className="bg-dark-800/50 border-gray-700 text-center">
            <CardContent className="p-6">
              <Crown className="h-12 w-12 text-gold-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-white mb-2">
                {mockVideos.filter((video) => video.isPremium).length}
              </div>
              <div className="text-gray-400">Vídeos Premium</div>
            </CardContent>
          </Card>
        </div>

        {/* Featured Videos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featuredVideos.map((video) => (
            <Card key={video.id} className="bg-dark-800/50 border-gray-700 card-hover group">
              <CardContent className="p-0">
                {/* Thumbnail */}
                <div
                  className="relative cursor-pointer"
                  onClick={() => (window.location.href = `/videos/watch/${video.id}`)}
                >
                  <div
                    className="w-full aspect-video bg-cover bg-center rounded-t-lg"
                    style={{ backgroundImage: `url(${video.thumbnail})` }}
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 rounded-t-lg" />

                  {/* Duration */}
                  <div className="absolute bottom-2 right-2">
                    <Badge className="bg-black/80 text-white">
                      <Clock className="h-3 w-3 mr-1" />
                      {video.duration}
                    </Badge>
                  </div>

                  {/* Premium Badge */}
                  {video.isPremium && (
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-gold-500 text-black">
                        <Crown className="h-3 w-3 mr-1" />
                        PREMIUM
                      </Badge>
                    </div>
                  )}

                  {/* Quality Badge */}
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-blue-600 text-white">{video.quality}</Badge>
                  </div>

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button size="lg" className="bg-primary-600/90 hover:bg-primary-700 rounded-full w-16 h-16">
                      <Play className="h-8 w-8 text-white" />
                    </Button>
                  </div>
                </div>

                {/* Video Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-white text-sm line-clamp-2 mb-2">{video.title}</h3>

                  <div className="flex items-center space-x-2 mb-2">
                    <div
                      className="w-6 h-6 rounded-full bg-cover bg-center"
                      style={{ backgroundImage: `url(${video.uploaderAvatar})` }}
                    />
                    <div className="flex items-center space-x-1">
                      <span className="text-gray-400 text-xs">{video.uploaderName}</span>
                      {video.uploaderVerified && <Verified className="h-3 w-3 text-blue-500 fill-current" />}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-3">
                      <span className="flex items-center">
                        <Eye className="h-3 w-3 mr-1" />
                        {formatViews(video.views)}
                      </span>
                      <span className="flex items-center">
                        <ThumbsUp className="h-3 w-3 mr-1" />
                        {formatViews(video.likes)}
                      </span>
                    </div>
                    <span>{formatDate(video.uploadDate)}</span>
                  </div>

                  {video.isPremium && (
                    <div className="mt-3 pt-3 border-t border-gray-700">
                      <div className="flex items-center justify-between">
                        <span className="text-gold-500 font-semibold">R$ {video.price}</span>
                        <Button size="sm" className="bg-gold-600 hover:bg-gold-700 text-black">
                          Comprar
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            variant="outline"
            className="border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white bg-transparent"
            onClick={() => (window.location.href = "/videos")}
          >
            <Play className="h-5 w-5 mr-2" />
            Ver Todos os Vídeos
          </Button>
        </div>
      </div>
    </section>
  )
}
