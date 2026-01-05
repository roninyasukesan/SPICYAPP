"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Play, Video, Users, Crown, Eye, Clock, Star, TrendingUp } from "lucide-react"
import { mockVideos } from "@/data/videos"
import { mockVideoRooms } from "@/data/video-chat"

export function SpicyTubeStats() {
  const totalViews = mockVideos.reduce((acc, video) => acc + video.views, 0)
  const totalLiveViewers = mockVideoRooms.reduce((acc, room) => acc + room.viewers, 0)
  const premiumVideos = mockVideos.filter((video) => video.isPremium).length
  const liveRooms = mockVideoRooms.filter((room) => room.isLive).length

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const stats = [
    {
      icon: <Play className="h-8 w-8 text-primary-500" />,
      value: mockVideos.length,
      label: "Vídeos Disponíveis",
      color: "from-primary-500/20 to-primary-600/20",
    },
    {
      icon: <Eye className="h-8 w-8 text-blue-500" />,
      value: formatNumber(totalViews),
      label: "Visualizações Totais",
      color: "from-blue-500/20 to-blue-600/20",
    },
    {
      icon: <Video className="h-8 w-8 text-red-500" />,
      value: liveRooms,
      label: "Transmissões ao Vivo",
      color: "from-red-500/20 to-red-600/20",
    },
    {
      icon: <Users className="h-8 w-8 text-green-500" />,
      value: formatNumber(totalLiveViewers),
      label: "Usuários Online",
      color: "from-green-500/20 to-green-600/20",
    },
    {
      icon: <Crown className="h-8 w-8 text-gold-500" />,
      value: premiumVideos,
      label: "Conteúdo Premium",
      color: "from-gold-500/20 to-gold-600/20",
    },
    {
      icon: <Star className="h-8 w-8 text-yellow-500" />,
      value: "4.8",
      label: "Avaliação Média",
      color: "from-yellow-500/20 to-yellow-600/20",
    },
    {
      icon: <Clock className="h-8 w-8 text-purple-500" />,
      value: "24/7",
      label: "Disponibilidade",
      color: "from-purple-500/20 to-purple-600/20",
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-orange-500" />,
      value: "+15%",
      label: "Crescimento Mensal",
      color: "from-orange-500/20 to-orange-600/20",
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className={`bg-gradient-to-br ${stat.color} border-gray-700/50 hover:scale-105 transition-transform duration-200`}
        >
          <CardContent className="p-4 text-center">
            <div className="flex justify-center mb-3">{stat.icon}</div>
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-gray-400 text-xs leading-tight">{stat.label}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
