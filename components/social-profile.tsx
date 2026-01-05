"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Crown,
  Shield,
  Verified,
  MessageCircle,
  UserPlus,
  MoreHorizontal,
  Grid3X3,
  Heart,
  Bookmark,
  MapPin,
  Calendar,
  LinkIcon,
} from "lucide-react"
import { mockUsers, mockPosts } from "@/data/social"
import { PostCard } from "@/components/post-card"

interface SocialProfileProps {
  username: string
}

export function SocialProfile({ username }: SocialProfileProps) {
  const [isFollowing, setIsFollowing] = useState(false)
  const [activeTab, setActiveTab] = useState("posts")

  // Find user by username (mock data)
  const user = mockUsers.find((u) => u.username === username) || mockUsers[0]
  const userPosts = mockPosts.filter((post) => post.userId === user.id)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <Card className="bg-dark-800/50 border-gray-700 mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
              {/* Avatar */}
              <div className="relative">
                <div
                  className="w-32 h-32 rounded-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${user.avatar})` }}
                />
                {user.isVip && (
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center">
                    <Crown className="h-4 w-4 text-black" />
                  </div>
                )}
              </div>

              {/* Profile Info */}
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <h1 className="text-3xl font-bold text-white">{user.name}</h1>
                      {user.isVerified && <Verified className="h-6 w-6 text-blue-500 fill-current" />}
                    </div>
                    <p className="text-gray-400 text-lg">@{user.username}</p>
                    {user.userType === "model" && (
                      <Badge className="bg-primary-500 text-white mt-2">
                        <Shield className="h-3 w-3 mr-1" />
                        Modelo Premium
                      </Badge>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-3 mt-4 md:mt-0">
                    <Button
                      onClick={() => setIsFollowing(!isFollowing)}
                      className={isFollowing ? "bg-gray-600 hover:bg-gray-700" : "bg-primary-600 hover:bg-primary-700"}
                    >
                      <UserPlus className="h-4 w-4 mr-2" />
                      {isFollowing ? "Seguindo" : "Seguir"}
                    </Button>
                    <Button
                      variant="outline"
                      className="border-gray-600 text-gray-300 bg-transparent"
                      onClick={() => (window.location.href = "/social/messages")}
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Mensagem
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex space-x-8 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{user.posts}</div>
                    <div className="text-gray-400 text-sm">Posts</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{user.followers.toLocaleString()}</div>
                    <div className="text-gray-400 text-sm">Seguidores</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{user.following}</div>
                    <div className="text-gray-400 text-sm">Seguindo</div>
                  </div>
                </div>

                {/* Bio */}
                {user.bio && <p className="text-gray-300 mb-4">{user.bio}</p>}

                {/* Additional Info */}
                <div className="flex flex-wrap items-center gap-4 text-gray-400 text-sm">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    São Paulo, Brasil
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    Entrou em Janeiro 2023
                  </div>
                  <div className="flex items-center">
                    <LinkIcon className="h-4 w-4 mr-1" />
                    <a href="#" className="text-primary-500 hover:underline">
                      spicymodels.com/isabella
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 bg-dark-800/50">
            <TabsTrigger value="posts" className="data-[state=active]:bg-primary-600">
              <Grid3X3 className="h-4 w-4 mr-2" />
              Posts
            </TabsTrigger>
            <TabsTrigger value="liked" className="data-[state=active]:bg-primary-600">
              <Heart className="h-4 w-4 mr-2" />
              Curtidas
            </TabsTrigger>
            <TabsTrigger value="saved" className="data-[state=active]:bg-primary-600">
              <Bookmark className="h-4 w-4 mr-2" />
              Salvos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="mt-6">
            {userPosts.length > 0 ? (
              <div className="space-y-6">
                {userPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <Card className="bg-dark-800/50 border-gray-700">
                <CardContent className="p-12 text-center">
                  <Grid3X3 className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">Nenhum post ainda</h3>
                  <p className="text-gray-400">Quando {user.name} compartilhar fotos, elas aparecerão aqui.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="liked" className="mt-6">
            <Card className="bg-dark-800/50 border-gray-700">
              <CardContent className="p-12 text-center">
                <Heart className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Posts curtidos</h3>
                <p className="text-gray-400">Posts que {user.name} curtiu aparecerão aqui.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="saved" className="mt-6">
            <Card className="bg-dark-800/50 border-gray-700">
              <CardContent className="p-12 text-center">
                <Bookmark className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Posts salvos</h3>
                <p className="text-gray-400">Posts salvos por {user.name} aparecerão aqui.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
