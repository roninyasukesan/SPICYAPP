"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Video, Users, Clock, DollarSign, Eye, Lock } from "lucide-react"

interface SpicyTubeLiveCarouselProps {
  title: string
  icon: React.ReactNode
  rooms: any[]
  isPrivate?: boolean
  size?: "normal" | "large"
}

export function SpicyTubeLiveCarousel({
  title,
  icon,
  rooms,
  isPrivate = false,
  size = "normal",
}: SpicyTubeLiveCarouselProps) {
  const [hoveredRoom, setHoveredRoom] = useState<string | null>(null)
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

  const cardWidth = size === "large" ? "w-80" : "w-64"
  const cardHeight = size === "large" ? "h-48" : "h-36"

  return (
    <div className="group">
      {/* Section Header */}
      <div className="flex items-center space-x-3 mb-6">
        {icon}
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        <Badge className="bg-red-500 text-white animate-pulse">{rooms.length} LIVE</Badge>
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
          {rooms.map((room) => (
            <div
              key={room.id}
              className={`${cardWidth} flex-shrink-0 group/card cursor-pointer`}
              onMouseEnter={() => setHoveredRoom(room.id)}
              onMouseLeave={() => setHoveredRoom(null)}
              onClick={() => (window.location.href = `/spicytube/live/${room.id}`)}
            >
              <Card className="bg-transparent border-none overflow-hidden">
                <CardContent className="p-0">
                  {/* Thumbnail */}
                  <div className={`relative ${cardHeight} overflow-hidden rounded-lg`}>
                    <div
                      className="w-full h-full bg-cover bg-center transition-transform duration-300 group-hover/card:scale-110"
                      style={{ backgroundImage: `url(${room.thumbnail})` }}
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

                    {/* Live Badge */}
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-red-500 text-white animate-pulse text-xs font-bold">
                        <Eye className="h-3 w-3 mr-1" />
                        AO VIVO
                      </Badge>
                    </div>

                    {/* Status Badges */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
                      {room.isPrivate && (
                        <Badge className="bg-gold-500 text-black text-xs">
                          <Lock className="h-3 w-3 mr-1" />
                          VIP
                        </Badge>
                      )}
                    </div>

                    {/* Viewers */}
                    <div className="absolute bottom-3 left-3">
                      <Badge className="bg-black/80 text-white text-xs">
                        <Users className="h-3 w-3 mr-1" />
                        {room.viewers}
                      </Badge>
                    </div>

                    {/* Duration */}
                    <div className="absolute bottom-3 right-3">
                      <Badge className="bg-black/80 text-white text-xs">
                        <Clock className="h-3 w-3 mr-1" />
                        {room.duration}
                      </Badge>
                    </div>

                    {/* Price */}
                    {room.price && (
                      <div className="absolute top-1/2 right-3 -translate-y-1/2">
                        <Badge className="bg-green-600 text-white text-xs">
                          <DollarSign className="h-3 w-3 mr-1" />
                          R$ {room.price}/min
                        </Badge>
                      </div>
                    )}

                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                      <Button
                        size="lg"
                        className="bg-red-600/90 hover:bg-red-700 text-white rounded-full w-16 h-16 p-0"
                      >
                        <Video className="h-8 w-8" />
                      </Button>
                    </div>

                    {/* Hover Info */}
                    {hoveredRoom === room.id && (
                      <div className="absolute inset-0 bg-black/60 flex items-end p-4 opacity-0 group-hover/card:opacity-100 transition-opacity">
                        <div className="w-full">
                          <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2">{room.name}</h3>

                          <div className="flex items-center space-x-2 mb-3">
                            <div className="w-6 h-6 rounded-full bg-gray-600" />
                            <span className="text-gray-300 text-sm">{room.hostName}</span>
                            <Badge className="bg-blue-500 text-white text-xs">VERIFICADA</Badge>
                          </div>

                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-4 text-sm text-gray-300">
                              <div className="flex items-center space-x-1">
                                <Users className="h-4 w-4" />
                                <span>{room.viewers} assistindo</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Clock className="h-4 w-4" />
                                <span>{room.duration}</span>
                              </div>
                            </div>
                          </div>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-1 mb-3">
                            {room.tags.slice(0, 3).map((tag: string) => (
                              <Badge key={tag} variant="outline" className="border-gray-500 text-gray-300 text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          {/* Action Button */}
                          <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                            <Video className="h-4 w-4 mr-2" />
                            {room.isPrivate ? "Entrar na Sala VIP" : "Assistir ao Vivo"}
                          </Button>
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
