"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Send,
  Paperclip,
  ImageIcon,
  Video,
  Smile,
  MoreVertical,
  Phone,
  Calendar,
  DollarSign,
  Heart,
  Check,
  CheckCheck,
} from "lucide-react"
import type { ChatMessage, Conversation } from "@/types/unified-profile"

interface RealTimeChatProps {
  conversationId: string
  currentUserId: string
  userType: "model" | "client"
}

// Mock data para demonstração
const mockConversation: Conversation = {
  id: "1",
  participants: [
    {
      id: "model1",
      name: "Isabella Rossi",
      avatar: "/placeholder.svg?height=100&width=100",
      type: "model",
      isOnline: true,
      lastSeen: "Online agora",
    },
    {
      id: "client1",
      name: "João Silva",
      avatar: "/placeholder.svg?height=100&width=100",
      type: "client",
      isOnline: false,
      lastSeen: "5 min atrás",
    },
  ],
  lastMessage: {
    id: "msg1",
    conversationId: "1",
    senderId: "model1",
    receiverId: "client1",
    content: "Olá! Como posso ajudá-lo hoje?",
    type: "text",
    timestamp: "2024-01-15T10:30:00Z",
    read: false,
    delivered: true,
  },
  unreadCount: 2,
  isPinned: false,
  isMuted: false,
  createdAt: "2024-01-15T10:00:00Z",
  updatedAt: "2024-01-15T10:30:00Z",
  platform: "general",
}

const mockMessages: ChatMessage[] = [
  {
    id: "1",
    conversationId: "1",
    senderId: "client1",
    receiverId: "model1",
    content: "Olá Isabella! Gostaria de saber mais sobre seus serviços.",
    type: "text",
    timestamp: "2024-01-15T10:00:00Z",
    read: true,
    delivered: true,
  },
  {
    id: "2",
    conversationId: "1",
    senderId: "model1",
    receiverId: "client1",
    content: "Olá! Fico feliz em ajudar. Que tipo de serviço você tem interesse?",
    type: "text",
    timestamp: "2024-01-15T10:05:00Z",
    read: true,
    delivered: true,
  },
  {
    id: "3",
    conversationId: "1",
    senderId: "client1",
    receiverId: "model1",
    content: "Estou interessado em um jantar para sexta-feira à noite.",
    type: "text",
    timestamp: "2024-01-15T10:10:00Z",
    read: true,
    delivered: true,
  },
  {
    id: "4",
    conversationId: "1",
    senderId: "model1",
    receiverId: "client1",
    content: "Perfeito! Sexta-feira tenho disponibilidade. Que horário você prefere?",
    type: "text",
    timestamp: "2024-01-15T10:15:00Z",
    read: true,
    delivered: true,
  },
  {
    id: "5",
    conversationId: "1",
    senderId: "client1",
    receiverId: "model1",
    content: "Por volta das 20h seria ideal. Qual seria o valor?",
    type: "text",
    timestamp: "2024-01-15T10:20:00Z",
    read: true,
    delivered: true,
  },
  {
    id: "6",
    conversationId: "1",
    senderId: "model1",
    receiverId: "client1",
    content:
      "Para jantar, meu valor é R$ 800 por 4 horas. Inclui companhia durante o jantar e conversa. Preciso de 30% de depósito para confirmar.",
    type: "text",
    timestamp: "2024-01-15T10:25:00Z",
    read: false,
    delivered: true,
  },
  {
    id: "7",
    conversationId: "1",
    senderId: "model1",
    receiverId: "client1",
    content: "Posso enviar mais detalhes sobre o que está incluído se desejar.",
    type: "text",
    timestamp: "2024-01-15T10:30:00Z",
    read: false,
    delivered: true,
  },
]

export function RealTimeChat({ conversationId, currentUserId, userType }: RealTimeChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages)
  const [newMessage, setNewMessage] = useState("")
  const [conversation, setConversation] = useState<Conversation>(mockConversation)
  const [isTyping, setIsTyping] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const otherParticipant = conversation.participants.find((p) => p.id !== currentUserId)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  useEffect(() => {
    // Simular mensagens em tempo real
    const interval = setInterval(() => {
      if (Math.random() > 0.95) {
        setIsTyping(true)
        setTimeout(() => {
          setIsTyping(false)
          // Adicionar nova mensagem simulada
        }, 2000)
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const sendMessage = () => {
    if (!newMessage.trim()) return

    const message: ChatMessage = {
      id: Date.now().toString(),
      conversationId,
      senderId: currentUserId,
      receiverId: otherParticipant?.id || "",
      content: newMessage,
      type: "text",
      timestamp: new Date().toISOString(),
      read: false,
      delivered: false,
    }

    setMessages((prev) => [...prev, message])
    setNewMessage("")

    // Simular entrega
    setTimeout(() => {
      setMessages((prev) => prev.map((msg) => (msg.id === message.id ? { ...msg, delivered: true } : msg)))
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const sendBookingRequest = () => {
    const bookingMessage: ChatMessage = {
      id: Date.now().toString(),
      conversationId,
      senderId: currentUserId,
      receiverId: otherParticipant?.id || "",
      content: "Solicitação de agendamento enviada",
      type: "booking",
      timestamp: new Date().toISOString(),
      read: false,
      delivered: true,
      metadata: {
        bookingId: "booking_" + Date.now(),
      },
    }

    setMessages((prev) => [...prev, bookingMessage])
  }

  const sendPayment = () => {
    const paymentMessage: ChatMessage = {
      id: Date.now().toString(),
      conversationId,
      senderId: currentUserId,
      receiverId: otherParticipant?.id || "",
      content: "Pagamento enviado",
      type: "payment",
      timestamp: new Date().toISOString(),
      read: false,
      delivered: true,
      metadata: {
        paymentAmount: 240,
      },
    }

    setMessages((prev) => [...prev, paymentMessage])
  }

  return (
    <div className="flex flex-col h-[600px] bg-dark-800 border border-gray-700 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700 bg-dark-900">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="w-10 h-10">
              <AvatarImage src={otherParticipant?.avatar || "/placeholder.svg"} />
              <AvatarFallback>{otherParticipant?.name[0]}</AvatarFallback>
            </Avatar>
            {otherParticipant?.isOnline && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-dark-900 rounded-full" />
            )}
          </div>
          <div>
            <h3 className="text-white font-semibold">{otherParticipant?.name}</h3>
            <p className="text-gray-400 text-sm">
              {otherParticipant?.isOnline ? "Online agora" : otherParticipant?.lastSeen}
            </p>
          </div>
          <Badge className="bg-primary-500/20 text-primary-400 border-primary-500/30">{conversation.platform}</Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            <Phone className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Video className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => {
          const isOwn = message.senderId === currentUserId
          const isBooking = message.type === "booking"
          const isPayment = message.type === "payment"

          return (
            <div key={message.id} className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[70%] ${isOwn ? "order-2" : "order-1"}`}>
                {!isOwn && (
                  <div className="flex items-center gap-2 mb-1">
                    <Avatar className="w-6 h-6">
                      <AvatarImage src={otherParticipant?.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{otherParticipant?.name[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-gray-400 text-xs">{otherParticipant?.name}</span>
                  </div>
                )}

                {isBooking ? (
                  <Card className="bg-blue-500/20 border-blue-500/30">
                    <CardContent className="p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="h-4 w-4 text-blue-400" />
                        <span className="text-blue-400 font-semibold">Solicitação de Agendamento</span>
                      </div>
                      <p className="text-gray-300 text-sm mb-3">Jantar - Sexta-feira, 20:00</p>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          Aceitar
                        </Button>
                        <Button size="sm" variant="outline" className="border-gray-600 bg-transparent">
                          Recusar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ) : isPayment ? (
                  <Card className="bg-green-500/20 border-green-500/30">
                    <CardContent className="p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="h-4 w-4 text-green-400" />
                        <span className="text-green-400 font-semibold">Pagamento Enviado</span>
                      </div>
                      <p className="text-gray-300 text-sm">Depósito: R$ {message.metadata?.paymentAmount}</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div
                    className={`rounded-lg p-3 ${isOwn ? "bg-primary-600 text-white" : "bg-dark-700 text-gray-300"}`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                )}

                <div className={`flex items-center gap-1 mt-1 ${isOwn ? "justify-end" : "justify-start"}`}>
                  <span className="text-gray-500 text-xs">{formatTime(message.timestamp)}</span>
                  {isOwn && (
                    <div className="flex items-center">
                      {message.delivered ? (
                        message.read ? (
                          <CheckCheck className="h-3 w-3 text-blue-400" />
                        ) : (
                          <CheckCheck className="h-3 w-3 text-gray-400" />
                        )
                      ) : (
                        <Check className="h-3 w-3 text-gray-400" />
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}

        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2">
              <Avatar className="w-6 h-6">
                <AvatarImage src={otherParticipant?.avatar || "/placeholder.svg"} />
                <AvatarFallback>{otherParticipant?.name[0]}</AvatarFallback>
              </Avatar>
              <div className="bg-dark-700 rounded-lg p-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      {userType === "client" && (
        <div className="px-4 py-2 border-t border-gray-700 bg-dark-900">
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              className="border-blue-500 text-blue-400 bg-transparent"
              onClick={sendBookingRequest}
            >
              <Calendar className="h-3 w-3 mr-1" />
              Agendar
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="border-green-500 text-green-400 bg-transparent"
              onClick={sendPayment}
            >
              <DollarSign className="h-3 w-3 mr-1" />
              Pagar
            </Button>
            <Button size="sm" variant="outline" className="border-pink-500 text-pink-400 bg-transparent">
              <Heart className="h-3 w-3 mr-1" />
              Gorjeta
            </Button>
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-gray-700 bg-dark-900">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            <Paperclip className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <ImageIcon className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Video className="h-4 w-4" />
          </Button>

          <div className="flex-1 relative">
            <Input
              ref={inputRef}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Digite sua mensagem..."
              className="bg-dark-800 border-gray-600 text-white pr-10"
            />
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1/2 transform -translate-y-1/2"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            >
              <Smile className="h-4 w-4" />
            </Button>
          </div>

          <Button onClick={sendMessage} disabled={!newMessage.trim()} className="bg-primary-600 hover:bg-primary-700">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
