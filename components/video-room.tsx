"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Phone,
  Users,
  MessageCircle,
  DollarSign,
  Maximize,
  Volume2,
  VolumeX,
  Heart,
  Gift,
  Shield,
  Verified,
  Send,
  ArrowLeft,
} from "lucide-react"
import { mockVideoRooms, mockChatMessages } from "@/data/video-chat"
import type { VideoCallState, ChatMessage } from "@/types/video-chat"

interface VideoRoomProps {
  roomId: string
}

export function VideoRoom({ roomId }: VideoRoomProps) {
  const [callState, setCallState] = useState<VideoCallState>({
    isConnected: false,
    isCameraOn: false,
    isMicOn: false,
    isScreenSharing: false,
    participants: [],
    duration: 0,
  })

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(mockChatMessages)
  const [newMessage, setNewMessage] = useState("")
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [showTipModal, setShowTipModal] = useState(false)

  const videoRef = useRef<HTMLVideoElement>(null)
  const chatRef = useRef<HTMLDivElement>(null)

  // Find room data
  const room = mockVideoRooms.find((r) => r.id === roomId) || mockVideoRooms[0]

  useEffect(() => {
    // Simulate connecting to video call
    const timer = setTimeout(() => {
      setCallState((prev) => ({ ...prev, isConnected: true }))
    }, 2000)

    // Duration timer
    const durationTimer = setInterval(() => {
      setCallState((prev) => ({ ...prev, duration: prev.duration + 1 }))
    }, 1000)

    return () => {
      clearTimeout(timer)
      clearInterval(durationTimer)
    }
  }, [])

  useEffect(() => {
    // Auto scroll chat to bottom
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight
    }
  }, [chatMessages])

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const message: ChatMessage = {
      id: Date.now().toString(),
      userId: "current-user",
      username: "Você",
      message: newMessage,
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      type: "message",
    }

    setChatMessages((prev) => [...prev, message])
    setNewMessage("")
  }

  const handleSendTip = (amount: number) => {
    const tipMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: "current-user",
      username: "Você",
      message: `💰 Enviou R$ ${amount} de gorjeta`,
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      type: "tip",
      amount,
    }

    setChatMessages((prev) => [...prev, tipMessage])
    setShowTipModal(false)
  }

  const toggleCamera = () => {
    setCallState((prev) => ({ ...prev, isCameraOn: !prev.isCameraOn }))
  }

  const toggleMic = () => {
    setCallState((prev) => ({ ...prev, isMicOn: !prev.isMicOn }))
  }

  const endCall = () => {
    window.history.back()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[80vh]">
        {/* Video Area */}
        <div className="lg:col-span-3">
          <Card className="bg-dark-800/50 border-gray-700 h-full flex flex-col">
            {/* Video Header */}
            <div className="p-4 border-b border-gray-700 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm" onClick={() => window.history.back()}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar
                </Button>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gray-600" />
                  <div>
                    <div className="flex items-center space-x-1">
                      <span className="font-semibold text-white">{room.hostName}</span>
                      <Verified className="h-4 w-4 text-blue-500 fill-current" />
                      <Shield className="h-4 w-4 text-primary-500" />
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Badge className="bg-red-500 text-white">
                        <Video className="h-3 w-3 mr-1" />
                        AO VIVO
                      </Badge>
                      <span className="text-gray-400">{formatDuration(callState.duration)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Badge className="bg-black/60 text-white">
                  <Users className="h-3 w-3 mr-1" />
                  {room.viewers}
                </Badge>
                {room.price && (
                  <Badge className="bg-green-600 text-white">
                    <DollarSign className="h-3 w-3 mr-1" />
                    R$ {room.price}/min
                  </Badge>
                )}
              </div>
            </div>

            {/* Video Content */}
            <div className="flex-1 relative bg-black rounded-b-lg overflow-hidden">
              {callState.isConnected ? (
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 rounded-full bg-gray-700 mx-auto mb-4 flex items-center justify-center">
                      <Video className="h-16 w-16 text-gray-500" />
                    </div>
                    <p className="text-white text-lg">Conectado com {room.hostName}</p>
                    <p className="text-gray-400">Vídeo simulado - WebRTC em desenvolvimento</p>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="animate-spin w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4" />
                    <p className="text-white">Conectando...</p>
                  </div>
                </div>
              )}

              {/* Video Controls */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="flex items-center space-x-3 bg-black/60 rounded-full px-6 py-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleCamera}
                    className={`rounded-full ${callState.isCameraOn ? "bg-green-600" : "bg-red-600"}`}
                  >
                    {callState.isCameraOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleMic}
                    className={`rounded-full ${callState.isMicOn ? "bg-green-600" : "bg-red-600"}`}
                  >
                    {callState.isMicOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
                  </Button>

                  <Button variant="ghost" size="sm" onClick={() => setIsMuted(!isMuted)} className="rounded-full">
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    className="rounded-full"
                  >
                    <Maximize className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={endCall}
                    className="rounded-full bg-red-600 hover:bg-red-700"
                  >
                    <Phone className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Chat Sidebar */}
        <div className="lg:col-span-1">
          <Card className="bg-dark-800/50 border-gray-700 h-full flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-700">
              <h3 className="font-semibold text-white flex items-center">
                <MessageCircle className="h-4 w-4 mr-2" />
                Chat ao Vivo
              </h3>
            </div>

            {/* Messages */}
            <div ref={chatRef} className="flex-1 p-4 overflow-y-auto space-y-3">
              {chatMessages.map((message) => (
                <div key={message.id} className="text-sm">
                  {message.type === "system" ? (
                    <div className="text-center text-gray-500 italic">{message.message}</div>
                  ) : message.type === "tip" ? (
                    <div className="bg-green-600/20 border border-green-600/40 rounded-lg p-2">
                      <div className="flex items-center space-x-2">
                        <Gift className="h-4 w-4 text-green-400" />
                        <span className="font-semibold text-green-400">{message.username}</span>
                      </div>
                      <div className="text-green-300">{message.message}</div>
                      <div className="text-xs text-green-500">{message.timestamp}</div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-semibold text-white">{message.username}</span>
                        <span className="text-xs text-gray-500">{message.timestamp}</span>
                      </div>
                      <div className="text-gray-300">{message.message}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="p-4 border-t border-gray-700 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <Button size="sm" onClick={() => setShowTipModal(true)} className="bg-green-600 hover:bg-green-700">
                  <Gift className="h-3 w-3 mr-1" />
                  Gorjeta
                </Button>
                <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 bg-transparent">
                  <Heart className="h-3 w-3 mr-1" />
                  Curtir
                </Button>
              </div>

              {/* Message Input */}
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  placeholder="Digite uma mensagem..."
                  className="flex-1 px-3 py-2 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none text-sm"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                />
                <Button size="sm" onClick={handleSendMessage} disabled={!newMessage.trim()}>
                  <Send className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Tip Modal */}
      {showTipModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="bg-dark-800 border-gray-700 max-w-md w-full">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Gift className="h-5 w-5 mr-2 text-green-500" />
                Enviar Gorjeta
              </h3>

              <div className="grid grid-cols-3 gap-3 mb-4">
                {[10, 25, 50, 100, 200, 500].map((amount) => (
                  <Button
                    key={amount}
                    onClick={() => handleSendTip(amount)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    R$ {amount}
                  </Button>
                ))}
              </div>

              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setShowTipModal(false)}
                  className="flex-1 border-gray-600 text-gray-300"
                >
                  Cancelar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
