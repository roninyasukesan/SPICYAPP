"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
  ThumbsUp,
  ThumbsDown,
  Share,
  Bookmark,
  Flag,
  Crown,
  Shield,
  Verified,
  Eye,
  Calendar,
  Send,
  MessageCircle,
  Lock,
  CreditCard,
} from "lucide-react"
import { mockVideos, mockComments } from "@/data/videos"
import type { VideoComment } from "@/types/videos"

interface VideoPlayerProps {
  videoId: string
}

export function VideoPlayer({ videoId }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(1)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const [hasAccess, setHasAccess] = useState(false)
  const [newComment, setNewComment] = useState("")
  const [comments, setComments] = useState<VideoComment[]>(mockComments)

  const videoRef = useRef<HTMLVideoElement>(null)
  const playerRef = useRef<HTMLDivElement>(null)

  // Find video data
  const video = mockVideos.find((v) => v.id === videoId) || mockVideos[0]
  const relatedVideos = mockVideos.filter((v) => v.id !== videoId).slice(0, 8)

  // Check if user has access to premium content
  useEffect(() => {
    if (!video.isPremium) {
      setHasAccess(true)
    } else {
      // Simulate checking if user purchased the video
      const purchased = localStorage.getItem(`video-${videoId}-purchased`)
      setHasAccess(!!purchased)
    }
  }, [video.isPremium, videoId])

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const formatViews = (views: number) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`
    return views.toString()
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const handlePurchase = () => {
    // Simulate purchase process
    localStorage.setItem(`video-${videoId}-purchased`, "true")
    setHasAccess(true)
    alert(`Vídeo "${video.title}" comprado com sucesso!`)
  }

  const handleAddComment = () => {
    if (!newComment.trim()) return

    const comment: VideoComment = {
      id: Date.now().toString(),
      videoId,
      userId: "current-user",
      username: "Você",
      userAvatar: "/placeholder.svg?height=40&width=40",
      content: newComment,
      likes: 0,
      dislikes: 0,
      timestamp: new Date().toISOString(),
    }

    setComments([comment, ...comments])
    setNewComment("")
  }

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number.parseFloat(e.target.value)
    setVolume(newVolume)
    if (videoRef.current) {
      videoRef.current.volume = newVolume
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Video Area */}
        <div className="lg:col-span-3 space-y-6">
          {/* Video Player */}
          <Card className="bg-dark-800/50 border-gray-700">
            <CardContent className="p-0">
              <div ref={playerRef} className="relative bg-black rounded-lg overflow-hidden">
                {hasAccess ? (
                  <>
                    <video
                      ref={videoRef}
                      className="w-full aspect-video"
                      poster={video.thumbnail}
                      onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                      onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                    >
                      <source src={video.videoUrl} type="video/mp4" />
                    </video>

                    {/* Video Controls */}
                    {showControls && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                        {/* Progress Bar */}
                        <div className="mb-4">
                          <input
                            type="range"
                            min="0"
                            max={duration}
                            value={currentTime}
                            onChange={(e) => {
                              const time = Number.parseFloat(e.target.value)
                              setCurrentTime(time)
                              if (videoRef.current) {
                                videoRef.current.currentTime = time
                              }
                            }}
                            className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <Button variant="ghost" size="sm" onClick={togglePlay}>
                              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                            </Button>

                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm" onClick={toggleMute}>
                                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                              </Button>
                              <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.1"
                                value={volume}
                                onChange={handleVolumeChange}
                                className="w-20 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
                              />
                            </div>

                            <span className="text-white text-sm">
                              {formatTime(currentTime)} / {formatTime(duration)}
                            </span>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm">
                              <Settings className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => setIsFullscreen(!isFullscreen)}>
                              <Maximize className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="w-full aspect-video flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                    <div className="text-center p-8">
                      <Lock className="h-16 w-16 text-gray-500 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-white mb-4">Conteúdo Premium</h3>
                      <p className="text-gray-400 mb-6">
                        Este é um vídeo premium. Compre o acesso para assistir em alta qualidade.
                      </p>
                      <div className="bg-dark-700 rounded-lg p-6 mb-6">
                        <div className="text-gold-500 text-3xl font-bold mb-2">R$ {video.price}</div>
                        <div className="text-gray-400 text-sm">Acesso vitalício</div>
                      </div>
                      <Button
                        size="lg"
                        onClick={handlePurchase}
                        className="bg-gold-600 hover:bg-gold-700 text-black font-semibold"
                      >
                        <CreditCard className="h-5 w-5 mr-2" />
                        Comprar Agora
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Video Info */}
          <Card className="bg-dark-800/50 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-white mb-2">{video.title}</h1>

                  <div className="flex items-center space-x-4 text-gray-400 text-sm mb-4">
                    <span className="flex items-center">
                      <Eye className="h-4 w-4 mr-1" />
                      {formatViews(video.views)} visualizações
                    </span>
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {formatDate(video.uploadDate)}
                    </span>
                    <Badge className="bg-blue-600 text-white">{video.quality}</Badge>
                    <Badge className={`${video.ageRating === "21+" ? "bg-red-600" : "bg-orange-600"} text-white`}>
                      {video.ageRating}
                    </Badge>
                  </div>
                </div>

                {video.isPremium && (
                  <Badge className="bg-gold-500 text-black">
                    <Crown className="h-4 w-4 mr-1" />
                    PREMIUM
                  </Badge>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <Button variant="outline" className="border-gray-600 text-gray-300 bg-transparent">
                    <ThumbsUp className="h-4 w-4 mr-2" />
                    {formatViews(video.likes)}
                  </Button>
                  <Button variant="outline" className="border-gray-600 text-gray-300 bg-transparent">
                    <ThumbsDown className="h-4 w-4 mr-2" />
                    {formatViews(video.dislikes)}
                  </Button>
                  <Button variant="outline" className="border-gray-600 text-gray-300 bg-transparent">
                    <Share className="h-4 w-4 mr-2" />
                    Compartilhar
                  </Button>
                  <Button variant="outline" className="border-gray-600 text-gray-300 bg-transparent">
                    <Bookmark className="h-4 w-4 mr-2" />
                    Salvar
                  </Button>
                </div>

                <Button variant="outline" className="border-red-500 text-red-400 bg-transparent">
                  <Flag className="h-4 w-4 mr-2" />
                  Denunciar
                </Button>
              </div>

              {/* Channel Info */}
              <div className="flex items-center justify-between p-4 bg-dark-700/50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div
                    className="w-12 h-12 rounded-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${video.uploaderAvatar})` }}
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-white">{video.uploaderName}</span>
                      {video.uploaderVerified && <Verified className="h-4 w-4 text-blue-500 fill-current" />}
                      <Shield className="h-4 w-4 text-primary-500" />
                    </div>
                    <span className="text-gray-400 text-sm">1.2M seguidores</span>
                  </div>
                </div>

                <Button className="bg-primary-600 hover:bg-primary-700">Seguir</Button>
              </div>

              {/* Description */}
              <div className="mt-6">
                <h3 className="font-semibold text-white mb-2">Descrição</h3>
                <p className="text-gray-300 leading-relaxed">{video.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {video.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="border-gray-600 text-gray-400">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Comments */}
          <Card className="bg-dark-800/50 border-gray-700">
            <CardContent className="p-6">
              <h3 className="font-semibold text-white mb-4 flex items-center">
                <MessageCircle className="h-5 w-5 mr-2" />
                Comentários ({comments.length})
              </h3>

              {/* Add Comment */}
              <div className="flex items-start space-x-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gray-600" />
                <div className="flex-1">
                  <textarea
                    placeholder="Adicione um comentário..."
                    className="w-full p-3 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none resize-none"
                    rows={3}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                  />
                  <div className="flex justify-end mt-2">
                    <Button
                      onClick={handleAddComment}
                      disabled={!newComment.trim()}
                      className="bg-primary-600 hover:bg-primary-700"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Comentar
                    </Button>
                  </div>
                </div>
              </div>

              {/* Comments List */}
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex items-start space-x-3">
                    <div
                      className="w-10 h-10 rounded-full bg-cover bg-center"
                      style={{ backgroundImage: `url(${comment.userAvatar})` }}
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-semibold text-white text-sm">{comment.username}</span>
                        <span className="text-gray-500 text-xs">
                          {new Date(comment.timestamp).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                      <p className="text-gray-300 text-sm mb-2">{comment.content}</p>
                      <div className="flex items-center space-x-4">
                        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-0">
                          <ThumbsUp className="h-3 w-3 mr-1" />
                          {comment.likes}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-0">
                          <ThumbsDown className="h-3 w-3 mr-1" />
                          {comment.dislikes}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-0">
                          Responder
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Related Videos */}
          <Card className="bg-dark-800/50 border-gray-700">
            <CardContent className="p-6">
              <h3 className="font-semibold text-white mb-4">Vídeos Relacionados</h3>
              <div className="space-y-4">
                {relatedVideos.map((relatedVideo) => (
                  <div
                    key={relatedVideo.id}
                    className="flex space-x-3 cursor-pointer hover:bg-dark-700/50 p-2 rounded-lg transition-colors"
                    onClick={() => (window.location.href = `/videos/watch/${relatedVideo.id}`)}
                  >
                    <div className="relative">
                      <div
                        className="w-24 h-16 bg-cover bg-center rounded"
                        style={{ backgroundImage: `url(${relatedVideo.thumbnail})` }}
                      />
                      <div className="absolute bottom-1 right-1">
                        <Badge className="bg-black/80 text-white text-xs">{relatedVideo.duration}</Badge>
                      </div>
                      {relatedVideo.isPremium && (
                        <div className="absolute top-1 left-1">
                          <Crown className="h-3 w-3 text-gold-500" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white text-sm font-medium line-clamp-2 mb-1">{relatedVideo.title}</h4>
                      <p className="text-gray-400 text-xs">{relatedVideo.uploaderName}</p>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <span>{formatViews(relatedVideo.views)} views</span>
                        <span>•</span>
                        <span>{formatDate(relatedVideo.uploadDate)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
