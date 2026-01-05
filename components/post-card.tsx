"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, MessageCircle, Share, Bookmark, MoreHorizontal, MapPin, Shield, Crown, Verified } from "lucide-react"
import type { Post } from "@/types/social"

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked)
  const [likesCount, setLikesCount] = useState(post.likes)
  const [showComments, setShowComments] = useState(false)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1)
  }

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "agora"
    if (diffInHours < 24) return `${diffInHours}h`
    return `${Math.floor(diffInHours / 24)}d`
  }

  return (
    <Card className="bg-dark-800/50 border-gray-700">
      <CardContent className="p-0">
        {/* Header */}
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div
                className="w-10 h-10 rounded-full bg-cover bg-center"
                style={{ backgroundImage: `url(${post.user.avatar})` }}
              />
              {post.user.isVip && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gold-500 rounded-full flex items-center justify-center">
                  <Crown className="h-2 w-2 text-black" />
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="font-semibold text-white">{post.user.username}</span>
                {post.user.isVerified && <Verified className="h-4 w-4 text-blue-500 fill-current" />}
                {post.user.userType === "model" && (
                  <Badge className="bg-primary-500 text-white text-xs">
                    <Shield className="h-2 w-2 mr-1" />
                    Modelo
                  </Badge>
                )}
              </div>
              {post.location && (
                <div className="flex items-center text-gray-400 text-sm">
                  <MapPin className="h-3 w-3 mr-1" />
                  {post.location}
                </div>
              )}
            </div>
          </div>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>

        {/* Images */}
        {post.images.length > 0 && (
          <div className="relative">
            {post.images.length === 1 ? (
              <div
                className="w-full aspect-square bg-cover bg-center"
                style={{ backgroundImage: `url(${post.images[0]})` }}
              />
            ) : (
              <div className="grid grid-cols-2 gap-1">
                {post.images.slice(0, 4).map((image, index) => (
                  <div
                    key={index}
                    className="aspect-square bg-cover bg-center relative"
                    style={{ backgroundImage: `url(${image})` }}
                  >
                    {index === 3 && post.images.length > 4 && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="text-white font-semibold">+{post.images.length - 4}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleLike} className="p-0">
                <Heart className={`h-6 w-6 ${isLiked ? "fill-red-500 text-red-500" : "text-gray-300"}`} />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setShowComments(!showComments)} className="p-0">
                <MessageCircle className="h-6 w-6 text-gray-300" />
              </Button>
              <Button variant="ghost" size="sm" className="p-0">
                <Share className="h-6 w-6 text-gray-300" />
              </Button>
            </div>
            <Button variant="ghost" size="sm" className="p-0">
              <Bookmark className="h-6 w-6 text-gray-300" />
            </Button>
          </div>

          {/* Likes */}
          <div className="mb-2">
            <span className="font-semibold text-white">{likesCount.toLocaleString()} curtidas</span>
          </div>

          {/* Caption */}
          <div className="mb-2">
            <span className="font-semibold text-white mr-2">{post.user.username}</span>
            <span className="text-gray-300">{post.content}</span>
          </div>

          {/* Hashtags */}
          {post.hashtags.length > 0 && (
            <div className="mb-2">
              {post.hashtags.map((hashtag) => (
                <span key={hashtag} className="text-blue-400 mr-2">
                  #{hashtag}
                </span>
              ))}
            </div>
          )}

          {/* Comments */}
          {post.comments > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowComments(!showComments)}
              className="p-0 text-gray-400 hover:text-white"
            >
              Ver todos os {post.comments} comentários
            </Button>
          )}

          {/* Time */}
          <div className="text-gray-500 text-xs mt-2">{formatTime(post.createdAt)}</div>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="border-t border-gray-700 p-4">
            <div className="space-y-3">
              {/* Mock comments */}
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-gray-600" />
                <div>
                  <span className="font-semibold text-white text-sm mr-2">usuario123</span>
                  <span className="text-gray-300 text-sm">Que foto incrível! 😍</span>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-gray-600" />
                <div>
                  <span className="font-semibold text-white text-sm mr-2">maria_sp</span>
                  <span className="text-gray-300 text-sm">Perfeita como sempre! ✨</span>
                </div>
              </div>
            </div>

            {/* Add comment */}
            <div className="flex items-center space-x-3 mt-4">
              <div className="w-8 h-8 rounded-full bg-gray-600" />
              <input
                type="text"
                placeholder="Adicione um comentário..."
                className="flex-1 bg-transparent text-white placeholder-gray-400 border-none outline-none"
              />
              <Button size="sm" className="text-blue-400 bg-transparent hover:bg-transparent p-0">
                Publicar
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
