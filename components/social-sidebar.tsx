"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Crown, Shield, Verified, TrendingUp, Users, MessageCircle } from "lucide-react"
import { mockUsers } from "@/data/social"

export function SocialSidebar() {
  const suggestedUsers = mockUsers.slice(0, 3)
  const trendingHashtags = [
    { tag: "SaoPaulo", posts: 1234 },
    { tag: "Luxury", posts: 892 },
    { tag: "VIP", posts: 567 },
    { tag: "Rio", posts: 445 },
    { tag: "Premium", posts: 334 },
  ]

  return (
    <div className="space-y-6">
      {/* Sugestões de Usuários */}
      <Card className="bg-dark-800/50 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Users className="h-5 w-5 mr-2 text-primary-500" />
            Sugestões para você
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {suggestedUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div
                    className="w-10 h-10 rounded-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${user.avatar})` }}
                  />
                  {user.isVip && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gold-500 rounded-full flex items-center justify-center">
                      <Crown className="h-2 w-2 text-black" />
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center space-x-1">
                    <span className="font-semibold text-white text-sm">{user.username}</span>
                    {user.isVerified && <Verified className="h-3 w-3 text-blue-500 fill-current" />}
                  </div>
                  <div className="flex items-center space-x-1">
                    {user.userType === "model" && (
                      <Badge className="bg-primary-500 text-white text-xs">
                        <Shield className="h-2 w-2 mr-1" />
                        Modelo
                      </Badge>
                    )}
                    <span className="text-gray-400 text-xs">{user.followers.toLocaleString()} seguidores</span>
                  </div>
                </div>
              </div>
              <Button size="sm" className="bg-primary-600 hover:bg-primary-700 text-xs">
                Seguir
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Trending Hashtags */}
      <Card className="bg-dark-800/50 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <TrendingUp className="h-5 w-5 mr-2 text-primary-500" />
            Trending
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {trendingHashtags.map((hashtag, index) => (
            <div key={hashtag.tag} className="flex items-center justify-between">
              <div>
                <div className="text-gray-400 text-xs">#{index + 1} Trending</div>
                <div className="text-white font-semibold">#{hashtag.tag}</div>
                <div className="text-gray-400 text-xs">{hashtag.posts.toLocaleString()} posts</div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="bg-dark-800/50 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white">Ações Rápidas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            className="w-full bg-green-600 hover:bg-green-700"
            onClick={() => (window.location.href = "/social/messages")}
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Mensagens
          </Button>
          <Button
            variant="outline"
            className="w-full border-gray-600 text-gray-300 bg-transparent"
            onClick={() => (window.location.href = "/social/explore")}
          >
            Explorar
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
