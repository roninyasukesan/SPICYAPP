"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Video, Users, Eye, Crown, Play, Clock } from "lucide-react"
import { mockVideoRooms } from "@/data/video-chat"

export function CamChatSection() {
  const liveRooms = mockVideoRooms.filter((room) => room.isLive).slice(0, 3)

  return (
    <section className="py-16 bg-dark-900/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold mb-4 gradient-text">Cam Chat ao Vivo</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Conecte-se ao vivo com nossas modelos em salas de vídeo privadas
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-dark-800/50 border-gray-700 text-center">
            <CardContent className="p-6">
              <Video className="h-12 w-12 text-primary-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-white mb-2">{mockVideoRooms.length}</div>
              <div className="text-gray-400">Salas Ativas</div>
            </CardContent>
          </Card>

          <Card className="bg-dark-800/50 border-gray-700 text-center">
            <CardContent className="p-6">
              <Users className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-white mb-2">
                {mockVideoRooms.reduce((acc, room) => acc + room.viewers, 0)}
              </div>
              <div className="text-gray-400">Usuários Online</div>
            </CardContent>
          </Card>

          <Card className="bg-dark-800/50 border-gray-700 text-center">
            <CardContent className="p-6">
              <Crown className="h-12 w-12 text-gold-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-white mb-2">
                {mockVideoRooms.filter((room) => room.isPrivate).length}
              </div>
              <div className="text-gray-400">Salas VIP</div>
            </CardContent>
          </Card>
        </div>

        {/* Live Rooms */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {liveRooms.map((room) => (
            <Card key={room.id} className="bg-dark-800/50 border-gray-700 card-hover group">
              <CardContent className="p-0">
                <div className="relative">
                  <div
                    className="w-full aspect-video bg-cover bg-center rounded-t-lg"
                    style={{ backgroundImage: `url(${room.thumbnail})` }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 rounded-t-lg" />

                  <div className="absolute top-3 left-3">
                    <Badge className="bg-red-500 text-white animate-pulse">
                      <Eye className="h-3 w-3 mr-1" />
                      AO VIVO
                    </Badge>
                  </div>

                  <div className="absolute top-3 right-3">
                    <Badge className="bg-black/60 text-white">
                      <Clock className="h-3 w-3 mr-1" />
                      {room.duration}
                    </Badge>
                  </div>

                  <div className="absolute bottom-3 left-3">
                    <Badge className="bg-black/60 text-white">
                      <Users className="h-3 w-3 mr-1" />
                      {room.viewers}
                    </Badge>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="lg"
                      className="bg-primary-600/90 hover:bg-primary-700 rounded-full w-16 h-16"
                      onClick={() => (window.location.href = `/cam-chat/room/${room.id}`)}
                    >
                      <Play className="h-8 w-8 text-white" />
                    </Button>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-white mb-2">{room.name}</h3>
                  <p className="text-gray-400 text-sm mb-3">{room.hostName}</p>

                  <Button
                    className="w-full bg-primary-600 hover:bg-primary-700"
                    onClick={() => (window.location.href = `/cam-chat/room/${room.id}`)}
                  >
                    Entrar na Sala
                  </Button>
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
            onClick={() => (window.location.href = "/cam-chat")}
          >
            <Video className="h-5 w-5 mr-2" />
            Ver Todas as Salas
          </Button>
        </div>
      </div>
    </section>
  )
}
