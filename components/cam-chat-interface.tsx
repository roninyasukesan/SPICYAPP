"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Video, Users, Clock, DollarSign, Eye, Play, Lock, Crown, Shield, Verified, Filter, Search } from "lucide-react"
import { mockVideoRooms } from "@/data/video-chat"
import type { VideoRoom } from "@/types/video-chat"

export function CamChatInterface() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "live" | "private">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredRooms = mockVideoRooms.filter((room) => {
    const matchesCategory =
      selectedCategory === "all" ||
      (selectedCategory === "live" && room.isLive) ||
      (selectedCategory === "private" && room.isPrivate)

    const matchesSearch =
      room.hostName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.name.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesCategory && matchesSearch
  })

  const handleJoinRoom = (room: VideoRoom) => {
    window.location.href = `/cam-chat/room/${room.id}`
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="font-playfair text-4xl font-bold mb-4 gradient-text">Cam Chat</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Conecte-se ao vivo com nossas modelos premium em salas de vídeo privadas
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-dark-800/50 border-gray-700">
            <CardContent className="p-4 text-center">
              <Video className="h-8 w-8 text-primary-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{mockVideoRooms.length}</div>
              <div className="text-gray-400 text-sm">Salas Ativas</div>
            </CardContent>
          </Card>

          <Card className="bg-dark-800/50 border-gray-700">
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">
                {mockVideoRooms.reduce((acc, room) => acc + room.viewers, 0)}
              </div>
              <div className="text-gray-400 text-sm">Usuários Online</div>
            </CardContent>
          </Card>

          <Card className="bg-dark-800/50 border-gray-700">
            <CardContent className="p-4 text-center">
              <Crown className="h-8 w-8 text-gold-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">
                {mockVideoRooms.filter((room) => room.isPrivate).length}
              </div>
              <div className="text-gray-400 text-sm">Salas VIP</div>
            </CardContent>
          </Card>

          <Card className="bg-dark-800/50 border-gray-700">
            <CardContent className="p-4 text-center">
              <Eye className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{mockVideoRooms.filter((room) => room.isLive).length}</div>
              <div className="text-gray-400 text-sm">Ao Vivo</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="bg-dark-800/50 border-gray-700">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar modelos ou salas..."
                  className="w-full pl-10 pr-4 py-2 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Category Filters */}
              <div className="flex space-x-2">
                <Button
                  variant={selectedCategory === "all" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("all")}
                  className={selectedCategory === "all" ? "bg-primary-600" : "border-gray-600 text-gray-300"}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Todas
                </Button>
                <Button
                  variant={selectedCategory === "live" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("live")}
                  className={selectedCategory === "live" ? "bg-primary-600" : "border-gray-600 text-gray-300"}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Ao Vivo
                </Button>
                <Button
                  variant={selectedCategory === "private" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("private")}
                  className={selectedCategory === "private" ? "bg-primary-600" : "border-gray-600 text-gray-300"}
                >
                  <Lock className="h-4 w-4 mr-2" />
                  Privadas
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Video Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => (
            <Card key={room.id} className="bg-dark-800/50 border-gray-700 card-hover group">
              <CardContent className="p-0">
                {/* Thumbnail */}
                <div className="relative">
                  <div
                    className="w-full aspect-video bg-cover bg-center rounded-t-lg"
                    style={{ backgroundImage: `url(${room.thumbnail})` }}
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 rounded-t-lg" />

                  {/* Status Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {room.isLive && (
                      <Badge className="bg-red-500 text-white animate-pulse">
                        <Eye className="h-3 w-3 mr-1" />
                        AO VIVO
                      </Badge>
                    )}
                    {room.isPrivate && (
                      <Badge className="bg-gold-500 text-black">
                        <Lock className="h-3 w-3 mr-1" />
                        PRIVADA
                      </Badge>
                    )}
                  </div>

                  {/* Duration */}
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-black/60 text-white">
                      <Clock className="h-3 w-3 mr-1" />
                      {room.duration}
                    </Badge>
                  </div>

                  {/* Viewers */}
                  <div className="absolute bottom-3 left-3">
                    <Badge className="bg-black/60 text-white">
                      <Users className="h-3 w-3 mr-1" />
                      {room.viewers}
                    </Badge>
                  </div>

                  {/* Price */}
                  {room.price && (
                    <div className="absolute bottom-3 right-3">
                      <Badge className="bg-green-600 text-white">
                        <DollarSign className="h-3 w-3 mr-1" />
                        R$ {room.price}/min
                      </Badge>
                    </div>
                  )}

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="lg"
                      className="bg-primary-600/90 hover:bg-primary-700 rounded-full w-16 h-16"
                      onClick={() => handleJoinRoom(room)}
                    >
                      <Play className="h-8 w-8 text-white" />
                    </Button>
                  </div>
                </div>

                {/* Room Info */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-white text-lg truncate">{room.name}</h3>
                  </div>

                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-gray-600" />
                    <div>
                      <div className="flex items-center space-x-1">
                        <span className="text-gray-300 text-sm">{room.hostName}</span>
                        <Verified className="h-3 w-3 text-blue-500 fill-current" />
                        <Shield className="h-3 w-3 text-primary-500" />
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {room.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="border-gray-600 text-gray-400 text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Action Button */}
                  <Button className="w-full bg-primary-600 hover:bg-primary-700" onClick={() => handleJoinRoom(room)}>
                    {room.isPrivate ? "Entrar na Sala Privada" : "Assistir Ao Vivo"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredRooms.length === 0 && (
          <Card className="bg-dark-800/50 border-gray-700">
            <CardContent className="p-12 text-center">
              <Video className="h-16 w-16 text-gray-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Nenhuma sala encontrada</h3>
              <p className="text-gray-400">Tente ajustar os filtros ou buscar por outros termos.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
