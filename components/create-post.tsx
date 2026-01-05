"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Camera, ImageIcon, MapPin, Smile } from "lucide-react"

export function CreatePost() {
  const [content, setContent] = useState("")
  const [showOptions, setShowOptions] = useState(false)

  return (
    <Card className="bg-dark-800/50 border-gray-700">
      <CardContent className="p-4">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 rounded-full bg-gray-600" />
          <div className="flex-1">
            <textarea
              placeholder="O que está acontecendo?"
              className="w-full bg-transparent text-white placeholder-gray-400 border-none outline-none resize-none"
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onFocus={() => setShowOptions(true)}
            />

            {showOptions && (
              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                      <ImageIcon className="h-5 w-5 mr-2" />
                      Foto
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                      <Camera className="h-5 w-5 mr-2" />
                      Câmera
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                      <MapPin className="h-5 w-5 mr-2" />
                      Local
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                      <Smile className="h-5 w-5 mr-2" />
                      Emoji
                    </Button>
                  </div>
                  <Button
                    className="bg-primary-600 hover:bg-primary-700"
                    disabled={!content.trim()}
                    onClick={() => {
                      // Handle post creation
                      setContent("")
                      setShowOptions(false)
                    }}
                  >
                    Publicar
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
