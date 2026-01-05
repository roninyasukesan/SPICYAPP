"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus, X, Crown, Verified, Heart, MessageCircle } from "lucide-react"
import { mockStories } from "@/data/social"

export function StoriesSection() {
  const [selectedStory, setSelectedStory] = useState<number | null>(null)
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0)

  const handleStoryClick = (storyIndex: number) => {
    setSelectedStory(storyIndex)
    setCurrentStoryIndex(0)
  }

  const closeStoryViewer = () => {
    setSelectedStory(null)
  }

  const nextStory = () => {
    if (selectedStory !== null && currentStoryIndex < mockStories.length - 1) {
      setCurrentStoryIndex(currentStoryIndex + 1)
    } else {
      closeStoryViewer()
    }
  }

  const prevStory = () => {
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(currentStoryIndex - 1)
    }
  }

  return (
    <>
      <section className="py-8 bg-dark-900/30">
        <div className="container mx-auto px-4">
          <h2 className="font-playfair text-2xl font-bold mb-6 text-white">Stories</h2>

          <div className="flex space-x-4 overflow-x-auto pb-4">
            {/* Add Story Button (for models) */}
            <div className="flex-shrink-0">
              <Card className="bg-dark-800/50 border-gray-700 cursor-pointer hover:bg-dark-700/50 transition-colors">
                <CardContent className="p-3 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center mb-2 mx-auto">
                    <Plus className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-xs text-gray-300">Adicionar</span>
                </CardContent>
              </Card>
            </div>

            {/* Stories */}
            {mockStories.map((story, index) => (
              <div key={story.id} className="flex-shrink-0">
                <Card
                  className="bg-dark-800/50 border-gray-700 cursor-pointer hover:bg-dark-700/50 transition-colors"
                  onClick={() => handleStoryClick(index)}
                >
                  <CardContent className="p-3 text-center relative">
                    <div
                      className={`w-16 h-16 rounded-full p-0.5 mb-2 mx-auto ${
                        !story.isViewed ? "bg-gradient-to-br from-primary-500 to-gold-500" : "bg-gray-600"
                      }`}
                    >
                      <div className="w-full h-full bg-dark-800 rounded-full p-0.5">
                        <div
                          className="w-full h-full bg-gray-700 rounded-full bg-cover bg-center"
                          style={{ backgroundImage: `url(${story.user.avatar})` }}
                        />
                      </div>
                    </div>

                    {story.user.isVip && (
                      <Badge className="absolute -top-1 -right-1 bg-gold-500 text-black text-xs px-1">
                        <Crown className="h-2 w-2 mr-1" />
                        VIP
                      </Badge>
                    )}

                    <span className="text-xs text-gray-300 block truncate max-w-[60px]">{story.user.name}</span>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Viewer Modal */}
      {selectedStory !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          <div className="relative w-full max-w-md h-full max-h-[80vh] bg-dark-900 rounded-lg overflow-hidden">
            {/* Story Progress */}
            <div className="absolute top-4 left-4 right-4 z-10">
              <div className="flex space-x-1">
                {mockStories.map((_, index) => (
                  <div
                    key={index}
                    className={`flex-1 h-1 rounded-full ${index <= currentStoryIndex ? "bg-white" : "bg-gray-600"}`}
                  />
                ))}
              </div>
            </div>

            {/* Story Header */}
            <div className="absolute top-8 left-4 right-4 z-10 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div
                    className="w-10 h-10 rounded-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${mockStories[currentStoryIndex].user.avatar})` }}
                  />
                  {mockStories[currentStoryIndex].user.isVip && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gold-500 rounded-full flex items-center justify-center">
                      <Crown className="h-2 w-2 text-black" />
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center space-x-1">
                    <span className="text-white font-semibold text-sm">{mockStories[currentStoryIndex].user.name}</span>
                    {mockStories[currentStoryIndex].user.isVerified && (
                      <Verified className="h-3 w-3 text-blue-500 fill-current" />
                    )}
                  </div>
                  <span className="text-gray-300 text-xs">
                    {new Date(mockStories[currentStoryIndex].createdAt).toLocaleTimeString("pt-BR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={closeStoryViewer}>
                <X className="h-5 w-5 text-white" />
              </Button>
            </div>

            {/* Story Content */}
            <div
              className="w-full h-full bg-cover bg-center relative cursor-pointer"
              style={{ backgroundImage: `url(${mockStories[currentStoryIndex].image})` }}
              onClick={nextStory}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Navigation Areas */}
              <div className="absolute inset-0 flex">
                <div
                  className="w-1/2 h-full"
                  onClick={(e) => {
                    e.stopPropagation()
                    prevStory()
                  }}
                />
                <div
                  className="w-1/2 h-full"
                  onClick={(e) => {
                    e.stopPropagation()
                    nextStory()
                  }}
                />
              </div>

              {/* Story Text */}
              <div className="absolute bottom-20 left-4 right-4">
                <p className="text-white text-lg font-semibold">{mockStories[currentStoryIndex].content}</p>
              </div>

              {/* Story Actions */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Button variant="ghost" size="sm" className="text-white">
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-white">
                    <MessageCircle className="h-5 w-5" />
                  </Button>
                </div>
                <span className="text-white text-sm">{mockStories[currentStoryIndex].views} visualizações</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
