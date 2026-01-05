"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Play, Clock, Eye, ThumbsUp, Crown, Verified, Grid3X3, List, Upload } from "lucide-react"
import { mockVideos, videoCategories } from "@/data/videos"

export function VideosInterface() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState<"recent" | "popular" | "duration">("recent")

  const filteredVideos = mockVideos.filter((video) => {
    const matchesCategory = selectedCategory === "all" || video.category === selectedCategory
    const matchesSearch =
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.uploaderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    return matchesCategory && matchesSearch
  })

  const sortedVideos = [...filteredVideos].sort((a, b) => {
    switch (sortBy) {
      case "popular":
        return b.views - a.views
      case "duration":
        return Number.parseInt(b.duration.split(":")[0]) - Number.parseInt(a.duration.split(":")[0])
      default:
        return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
    }
  })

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
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} semanas atrás`
    return `${Math.floor(diffInDays / 30)} meses atrás`
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-playfair text-4xl font-bold gradient-text">Spicy Videos</h1>
            <p className="text-gray-400 mt-2">Conteúdo premium e gratuito para adultos</p>
          </div>

          <Button
            className="bg-primary-600 hover:bg-primary-700"
            onClick={() => (window.location.href = "/videos/upload")}
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload de Vídeo
          </Button>
        </div>

        {/* Search and Filters */}
        <Card className="bg-dark-800/50 border-gray-700">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar vídeos, modelos ou tags..."
                  className="w-full pl-10 pr-4 py-2 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Sort */}
              <select
                className="px-4 py-2 bg-dark-700 border border-gray-600 rounded-lg text-white focus:border-primary-500 focus:outline-none"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
              >
                <option value="recent">Mais Recentes</option>
                <option value="popular">Mais Populares</option>
                <option value="duration">Maior Duração</option>
              </select>

              {/* View Mode */}
              <div className="flex bg-dark-700 rounded-lg p-1">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={viewMode === "grid" ? "bg-primary-600" : ""}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={viewMode === "list" ? "bg-primary-600" : ""}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Categories */}
        <div className="flex overflow-x-auto pb-2 space-x-2">
          {videoCategories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex-shrink-0 ${
                selectedCategory === category.id ? "bg-primary-600" : "border-gray-600 text-gray-300 bg-transparent"
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
              {category.isPremium && <Crown className="h-3 w-3 ml-1 text-gold-500" />}
              <Badge variant="secondary" className="ml-2 bg-gray-700 text-gray-300">
                {category.videoCount}
              </Badge>
            </Button>
          ))}
        </div>

        {/* Videos Grid/List */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedVideos.map((video) => (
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
        ) : (
          <div className="space-y-4">
            {sortedVideos.map((video) => (
              <Card key={video.id} className="bg-dark-800/50 border-gray-700 card-hover">
                <CardContent className="p-0">
                  <div className="flex">
                    {/* Thumbnail */}
                    <div
                      className="relative w-80 h-48 flex-shrink-0 cursor-pointer"
                      onClick={() => (window.location.href = `/videos/watch/${video.id}`)}
                    >
                      <div
                        className="w-full h-full bg-cover bg-center rounded-l-lg"
                        style={{ backgroundImage: `url(${video.thumbnail})` }}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-l-lg" />

                      <div className="absolute bottom-2 right-2">
                        <Badge className="bg-black/80 text-white">{video.duration}</Badge>
                      </div>

                      {video.isPremium && (
                        <div className="absolute top-2 left-2">
                          <Badge className="bg-gold-500 text-black">
                            <Crown className="h-3 w-3 mr-1" />
                            PREMIUM
                          </Badge>
                        </div>
                      )}

                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="lg" className="bg-primary-600/90 hover:bg-primary-700 rounded-full w-12 h-12">
                          <Play className="h-6 w-6 text-white" />
                        </Button>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="font-semibold text-white text-lg mb-2 line-clamp-2">{video.title}</h3>

                          <div className="flex items-center space-x-2 mb-3">
                            <div
                              className="w-8 h-8 rounded-full bg-cover bg-center"
                              style={{ backgroundImage: `url(${video.uploaderAvatar})` }}
                            />
                            <div className="flex items-center space-x-1">
                              <span className="text-gray-300">{video.uploaderName}</span>
                              {video.uploaderVerified && <Verified className="h-4 w-4 text-blue-500 fill-current" />}
                            </div>
                          </div>

                          <p className="text-gray-400 text-sm line-clamp-2 mb-3">{video.description}</p>

                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span className="flex items-center">
                              <Eye className="h-4 w-4 mr-1" />
                              {formatViews(video.views)} visualizações
                            </span>
                            <span className="flex items-center">
                              <ThumbsUp className="h-4 w-4 mr-1" />
                              {formatViews(video.likes)}
                            </span>
                            <span>{formatDate(video.uploadDate)}</span>
                            <Badge className="bg-blue-600 text-white">{video.quality}</Badge>
                          </div>
                        </div>

                        {video.isPremium && (
                          <div className="ml-4 text-right">
                            <div className="text-gold-500 font-bold text-xl mb-2">R$ {video.price}</div>
                            <Button className="bg-gold-600 hover:bg-gold-700 text-black">Comprar Acesso</Button>
                          </div>
                        )}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1">
                        {video.tags.slice(0, 4).map((tag) => (
                          <Badge key={tag} variant="outline" className="border-gray-600 text-gray-400 text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {sortedVideos.length === 0 && (
          <Card className="bg-dark-800/50 border-gray-700">
            <CardContent className="p-12 text-center">
              <Play className="h-16 w-16 text-gray-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Nenhum vídeo encontrado</h3>
              <p className="text-gray-400">Tente ajustar os filtros ou buscar por outros termos.</p>
            </CardContent>
          </Card>
        )}

        {/* Load More */}
        {sortedVideos.length > 0 && (
          <div className="text-center">
            <Button
              variant="outline"
              size="lg"
              className="border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white bg-transparent"
            >
              Carregar Mais Vídeos
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
