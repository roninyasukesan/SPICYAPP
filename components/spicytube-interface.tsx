"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Video, TrendingUp, Users, Crown, Plus, Star, Eye } from "lucide-react"
import { SpicyTubeHero } from "@/components/spicytube-hero"
import { SpicyTubeCarousel } from "@/components/spicytube-carousel"
import { SpicyTubeLiveCarousel } from "@/components/spicytube-live-carousel"
import { mockVideos } from "@/data/videos"
import { mockVideoRooms } from "@/data/video-chat"

export function SpicyTubeInterface() {
  const [activeTab, setActiveTab] = useState("home")
  const [isMuted, setIsMuted] = useState(true)

  const featuredVideo = mockVideos[0]
  const trendingVideos = mockVideos.slice(0, 10)
  const premiumVideos = mockVideos.filter((video) => video.isPremium).slice(0, 10)
  const recentVideos = mockVideos.slice(5, 15)
  const popularVideos = [...mockVideos].sort((a, b) => b.views - a.views).slice(0, 10)
  const liveRooms = mockVideoRooms.filter((room) => room.isLive)
  const privateRooms = mockVideoRooms.filter((room) => room.isPrivate)

  return (
    <div className="min-h-screen bg-black">
      {/* Navigation */}
      <div className="relative z-50">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent">
            <div className="container mx-auto px-4 pt-4">
              <TabsList className="bg-transparent border-none h-auto p-0 space-x-8">
                <TabsTrigger
                  value="home"
                  className="bg-transparent border-none text-white data-[state=active]:text-primary-400 data-[state=active]:bg-transparent text-lg font-semibold hover:text-gray-300 transition-colors"
                >
                  Início
                </TabsTrigger>
                <TabsTrigger
                  value="videos"
                  className="bg-transparent border-none text-white data-[state=active]:text-primary-400 data-[state=active]:bg-transparent text-lg font-semibold hover:text-gray-300 transition-colors"
                >
                  Vídeos
                </TabsTrigger>
                <TabsTrigger
                  value="live"
                  className="bg-transparent border-none text-white data-[state=active]:text-primary-400 data-[state=active]:bg-transparent text-lg font-semibold hover:text-gray-300 transition-colors"
                >
                  Ao Vivo
                  <Badge className="bg-red-500 text-white animate-pulse ml-2">{liveRooms.length}</Badge>
                </TabsTrigger>
                <TabsTrigger
                  value="premium"
                  className="bg-transparent border-none text-white data-[state=active]:text-gold-400 data-[state=active]:bg-transparent text-lg font-semibold hover:text-gray-300 transition-colors"
                >
                  <Crown className="h-4 w-4 mr-2" />
                  Premium
                </TabsTrigger>
              </TabsList>
            </div>
          </div>

          {/* Home Tab */}
          <TabsContent value="home" className="mt-0">
            <div className="space-y-12">
              {/* Hero Section */}
              <SpicyTubeHero video={featuredVideo} isMuted={isMuted} setIsMuted={setIsMuted} />

              {/* Content Rows */}
              <div className="space-y-12 px-4 md:px-8">
                {/* Trending Now */}
                <SpicyTubeCarousel
                  title="Em Alta Agora"
                  icon={<TrendingUp className="h-6 w-6" />}
                  videos={trendingVideos}
                  showRanking={true}
                />

                {/* Premium Content */}
                <SpicyTubeCarousel
                  title="Conteúdo Premium"
                  icon={<Crown className="h-6 w-6 text-gold-500" />}
                  videos={premiumVideos}
                  isPremium={true}
                />

                {/* Live Streams */}
                <SpicyTubeLiveCarousel
                  title="Transmissões ao Vivo"
                  icon={<Video className="h-6 w-6 text-red-500" />}
                  rooms={liveRooms}
                />

                {/* Recently Added */}
                <SpicyTubeCarousel
                  title="Adicionados Recentemente"
                  icon={<Plus className="h-6 w-6" />}
                  videos={recentVideos}
                />

                {/* Most Popular */}
                <SpicyTubeCarousel title="Mais Populares" icon={<Star className="h-6 w-6" />} videos={popularVideos} />

                {/* Private Rooms */}
                <SpicyTubeLiveCarousel
                  title="Salas VIP Privadas"
                  icon={<Crown className="h-6 w-6 text-gold-500" />}
                  rooms={privateRooms}
                  isPrivate={true}
                />
              </div>
            </div>
          </TabsContent>

          {/* Videos Tab */}
          <TabsContent value="videos" className="mt-0">
            <div className="pt-20 space-y-12 px-4 md:px-8">
              <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-white mb-4">Biblioteca de Vídeos</h1>
                <p className="text-gray-400 text-lg">Explore nossa coleção completa de conteúdo premium</p>
              </div>

              {/* Categories */}
              <SpicyTubeCarousel
                title="Mais Assistidos"
                icon={<Eye className="h-6 w-6" />}
                videos={popularVideos}
                size="large"
              />

              <SpicyTubeCarousel
                title="Premium Exclusivo"
                icon={<Crown className="h-6 w-6 text-gold-500" />}
                videos={premiumVideos}
                isPremium={true}
                size="large"
              />

              <SpicyTubeCarousel
                title="Novos Lançamentos"
                icon={<Plus className="h-6 w-6" />}
                videos={recentVideos}
                size="large"
              />

              <SpicyTubeCarousel
                title="Tendências"
                icon={<TrendingUp className="h-6 w-6" />}
                videos={trendingVideos}
                size="large"
              />
            </div>
          </TabsContent>

          {/* Live Tab */}
          <TabsContent value="live" className="mt-0">
            <div className="pt-20 space-y-12 px-4 md:px-8">
              <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-white mb-4">Transmissões ao Vivo</h1>
                <p className="text-gray-400 text-lg">Conecte-se com suas modelos favoritas em tempo real</p>
              </div>

              <SpicyTubeLiveCarousel
                title="Ao Vivo Agora"
                icon={<Video className="h-6 w-6 text-red-500" />}
                rooms={liveRooms}
                size="large"
              />

              <SpicyTubeLiveCarousel
                title="Salas VIP"
                icon={<Crown className="h-6 w-6 text-gold-500" />}
                rooms={privateRooms}
                isPrivate={true}
                size="large"
              />

              <SpicyTubeLiveCarousel
                title="Mais Populares"
                icon={<Users className="h-6 w-6" />}
                rooms={[...mockVideoRooms].sort((a, b) => b.viewers - a.viewers)}
                size="large"
              />
            </div>
          </TabsContent>

          {/* Premium Tab */}
          <TabsContent value="premium" className="mt-0">
            <div className="pt-20 space-y-12 px-4 md:px-8">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center mb-4">
                  <Crown className="h-12 w-12 text-gold-500 mr-4" />
                  <h1 className="text-4xl font-bold gradient-text">Conteúdo Premium</h1>
                </div>
                <p className="text-gray-400 text-lg">Acesso exclusivo ao melhor conteúdo da plataforma</p>
              </div>

              {/* Premium Hero */}
              <Card className="bg-gradient-to-r from-gold-600/20 to-primary-600/20 border-gold-500/50 mb-12">
                <CardContent className="p-12 text-center">
                  <Crown className="h-16 w-16 text-gold-500 mx-auto mb-6" />
                  <h2 className="text-3xl font-bold text-white mb-4">Seja Premium</h2>
                  <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                    Acesso ilimitado a todos os vídeos premium, transmissões VIP exclusivas e conteúdo em 4K
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="bg-gold-600 hover:bg-gold-700 text-black font-semibold">
                      <Crown className="h-5 w-5 mr-2" />
                      Assinar Premium - R$ 29,90/mês
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-gold-500 text-gold-400 hover:bg-gold-500 hover:text-black bg-transparent"
                    >
                      Ver Planos
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <SpicyTubeCarousel
                title="Exclusivos Premium"
                icon={<Crown className="h-6 w-6 text-gold-500" />}
                videos={premiumVideos}
                isPremium={true}
                size="large"
              />

              <SpicyTubeLiveCarousel
                title="Salas VIP Exclusivas"
                icon={<Crown className="h-6 w-6 text-gold-500" />}
                rooms={privateRooms}
                isPrivate={true}
                size="large"
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
