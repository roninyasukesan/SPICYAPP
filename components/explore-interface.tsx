"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, TrendingUp, Users, Hash, Crown, Shield, Verified } from "lucide-react"
import { mockUsers, mockPosts } from "@/data/social"

export function ExploreInterface() {
  const [activeTab, setActiveTab] = useState<"posts" | "users" | "hashtags">("posts")
  const [searchQuery, setSearchQuery] = useState("")

  const trendingHashtags = [
    { tag: "SaoPaulo", posts: 1234, growth: "+12%" },
    { tag: "Luxury", posts: 892, growth: "+8%" },
    { tag: "VIP", posts: 567, growth: "+15%" },
    { tag: "Rio", posts: 445, growth: "+5%" },
    { tag: "Premium", posts: 334, growth: "+20%" },
    { tag: "Eventos", posts: 289, growth: "+7%" },
    { tag: "Viagem", posts: 234, growth: "+18%" },
    { tag: "Jantar", posts: 198, growth: "+3%" },
  ]

  const exploreUsers = mockUsers.filter((user) => user.userType === "model")

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="font-playfair text-4xl font-bold mb-4 gradient-text">Explorar</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Descubra novos perfis, conteúdos e tendências na plataforma
          </p>
        </div>

        {/* Search */}
        <Card className="bg-dark-800/50 border-gray-700">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar usuários, hashtags ou conteúdo..."
                className="w-full pl-12 pr-4 py-3 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <div className="flex justify-center">
          <div className="flex bg-dark-800/50 rounded-lg p-1">
            <Button
              variant={activeTab === "posts" ? "default" : "ghost"}
              onClick={() => setActiveTab("posts")}
              className={activeTab === "posts" ? "bg-primary-600" : ""}
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Posts
            </Button>
            <Button
              variant={activeTab === "users" ? "default" : "ghost"}
              onClick={() => setActiveTab("users")}
              className={activeTab === "users" ? "bg-primary-600" : ""}
            >
              <Users className="h-4 w-4 mr-2" />
              Usuários
            </Button>
            <Button
              variant={activeTab === "hashtags" ? "default" : "ghost"}
              onClick={() => setActiveTab("hashtags")}
              className={activeTab === "hashtags" ? "bg-primary-600" : ""}
            >
              <Hash className="h-4 w-4 mr-2" />
              Hashtags
            </Button>
          </div>
        </div>

        {/* Content */}
        {activeTab === "posts" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockPosts.map((post) => (
              <Card key={post.id} className="bg-dark-800/50 border-gray-700 card-hover cursor-pointer">
                <CardContent className="p-0">
                  <div className="relative aspect-square">
                    <div
                      className="w-full h-full bg-cover bg-center rounded-t-lg"
                      style={{ backgroundImage: `url(${post.images[0]})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-t-lg" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <div
                          className="w-8 h-8 rounded-full bg-cover bg-center"
                          style={{ backgroundImage: `url(${post.user.avatar})` }}
                        />
                        <span className="text-white font-semibold text-sm">{post.user.username}</span>
                        {post.user.isVerified && <Verified className="h-3 w-3 text-blue-500 fill-current" />}
                      </div>
                      <p className="text-white text-sm line-clamp-2">{post.content}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === "users" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exploreUsers.map((user) => (
              <Card key={user.id} className="bg-dark-800/50 border-gray-700 card-hover">
                <CardContent className="p-6 text-center">
                  <div className="relative inline-block mb-4">
                    <div
                      className="w-20 h-20 rounded-full bg-cover bg-center mx-auto"
                      style={{ backgroundImage: `url(${user.avatar})` }}
                    />
                    {user.isVip && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gold-500 rounded-full flex items-center justify-center">
                        <Crown className="h-3 w-3 text-black" />
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-center space-x-1 mb-2">
                    <h3 className="font-semibold text-white">{user.name}</h3>
                    {user.isVerified && <Verified className="h-4 w-4 text-blue-500 fill-current" />}
                  </div>
                  <p className="text-gray-400 text-sm mb-2">@{user.username}</p>
                  {user.userType === "model" && (
                    <Badge className="bg-primary-500 text-white mb-3">
                      <Shield className="h-3 w-3 mr-1" />
                      Modelo Premium
                    </Badge>
                  )}
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">{user.bio}</p>
                  <div className="flex justify-center space-x-4 mb-4 text-sm">
                    <div className="text-center">
                      <div className="font-semibold text-white">{user.posts}</div>
                      <div className="text-gray-400">Posts</div>
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-white">{user.followers.toLocaleString()}</div>
                      <div className="text-gray-400">Seguidores</div>
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-white">{user.following}</div>
                      <div className="text-gray-400">Seguindo</div>
                    </div>
                  </div>
                  <Button className="w-full bg-primary-600 hover:bg-primary-700">Seguir</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === "hashtags" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {trendingHashtags.map((hashtag, index) => (
              <Card key={hashtag.tag} className="bg-dark-800/50 border-gray-700 card-hover cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm">#{index + 1} Trending</span>
                    <Badge className="bg-green-500 text-white text-xs">{hashtag.growth}</Badge>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">#{hashtag.tag}</h3>
                  <p className="text-gray-400 text-sm">{hashtag.posts.toLocaleString()} posts</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
