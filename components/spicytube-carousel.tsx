"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Play, Crown, Star, Eye, Clock, ThumbsUp, Plus, Info } from "lucide-react"

interface SpicyTubeCarouselProps {
  title: string
  icon: React.ReactNode
  videos: any[]
  showRanking?: boolean
  isPremium?: boolean
  size?: "normal" | "large"
}

export function SpicyTubeCarousel({
  title,
  icon,
  videos,
  showRanking = false,
  isPremium = false,
  size = "normal",
}: SpicyTubeCarouselProps) {
  const [hoveredVideo, setHoveredVideo] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = size === "large" ? 800 : 600
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  const formatViews = (views: number) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`
    return views.toString()
  }

  const cardWidth = size === "large" ? "w-80" : "w-64"
  const cardHeight = size === "large" ? "h-48" : "h-36"

  return (
    <div className="group">
      {/* Section Header */}
      <div className="flex items-center space-x-3 mb-6">
        {icon}
        <h2 className="text-2xl font-bold text-white">{title}</h2>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Navigation Buttons */}
        <Button
          variant="ghost"
          size="sm"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/80 hover:bg-black text-white rounded-full w-12 h-12 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => scroll("left")}
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/80 hover:bg-black text-white rounded-full w-12 h-12 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => scroll("right")}
        >
          <ChevronRight className="h-6 w-6" />
        </Button>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex space-x-4 overflow-x-auto scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {videos.map((video, index) => (
            <div
              key={video.id}
              className={`${cardWidth} flex-shrink-0 group/card cursor-pointer`}
              onMouseEnter={() => setHoveredVideo(video.id)}
              onMouseLeave={() => setHoveredVideo(null)}
              onClick={() => (window.location.href = `/spicytube/watch/${video.id}`)}
            >
              <Card className="bg-transparent border-none overflow-hidden">
                <CardContent className="p-0">
                  {/* Thumbnail */}
                  <div className={`relative ${cardHeight} overflow-hidden rounded-lg`}>
                    <div
                      className="w-full h-full bg-cover bg-center transition-transform duration-300 group-hover/card:scale-110"
                      style={{ backgroundImage: `url(${video.thumbnail})` }}
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

                    {/* Ranking Number */}
                    {showRanking && (
                      <div className="absolute top-4 left-4">
                        <div
                          className="text-6xl font-black text-white stroke-black"
                          style={{ WebkitTextStroke: "2px black" }}
                        >
                          {index + 1}
                        </div>
                      </div>
                    )}

                    {/* Badges */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
                      {video.isPremium && (
                        <Badge className="bg-gold-500 text-black text-xs">
                          <Crown className="h-3 w-3 mr-1" />
                          PREMIUM
                        </Badge>
                      )}
                      <Badge className="bg-blue-600 text-white text-xs">{video.quality}</Badge>
                    </div>

                    {/* Duration */}
                    <div className="absolute bottom-3 right-3">
                      <Badge className="bg-black/80 text-white text-xs">
                        <Clock className="h-3 w-3 mr-1" />
                        {video.duration}
                      </Badge>
                    </div>

                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                      <Button size="lg" className="bg-white/90 hover:bg-white text-black rounded-full w-16 h-16 p-0">
                        <Play className="h-8 w-8 fill-current" />
                      </Button>
                    </div>

                    {/* Hover Info */}
                    {hoveredVideo === video.id && (
                      <div className="absolute inset-0 bg-black/60 flex items-end p-4 opacity-0 group-hover/card:opacity-100 transition-opacity">
                        <div className="w-full">
                          <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2">{video.title}</h3>

                          <div className="flex items-center space-x-4 text-sm text-gray-300 mb-3">
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-current" />
                              <span>4.8</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Eye className="h-4 w-4" />
                              <span>{formatViews(video.views)}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <ThumbsUp className="h-4 w-4" />
                              <span>{formatViews(video.likes)}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div
                                className="w-6 h-6 rounded-full bg-cover bg-center"
                                style={{ backgroundImage: `url(${video.uploaderAvatar})` }}
                              />
                              <span className="text-gray-300 text-sm">{video.uploaderName}</span>
                            </div>

                            {video.isPremium && (
                              <Badge className="bg-gold-600 text-black text-xs">R$ {video.price}</Badge>
                            )}
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center space-x-2 mt-3">
                            <Button size="sm" className="bg-white text-black hover:bg-gray-200 flex-1">
                              <Play className="h-4 w-4 mr-2" />
                              Assistir
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-gray-400 text-white hover:bg-white/10 bg-transparent"
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-gray-400 text-white hover:bg-white/10 bg-transparent"
                            >
                              <Info className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
