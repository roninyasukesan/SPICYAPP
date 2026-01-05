"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Send,
  ImageIcon,
  Camera,
  Smile,
  Phone,
  Video,
  MoreVertical,
  Crown,
  Shield,
  Verified,
} from "lucide-react"
import { mockConversations } from "@/data/social"
import type { Conversation, Message } from "@/types/social"

export function MessagesInterface() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(mockConversations[0])
  const [newMessage, setNewMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredConversations = mockConversations.filter((conv) =>
    conv.participants.some((user) => user.name.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return

    // Handle sending message
    setNewMessage("")
  }

  const mockMessages: Message[] = [
    {
      id: "1",
      senderId: "2",
      receiverId: "1",
      content: "Oi Isabella! Como você está?",
      type: "text",
      createdAt: "2024-01-15T20:00:00Z",
      isRead: true,
    },
    {
      id: "2",
      senderId: "1",
      receiverId: "2",
      content: "Oi João! Estou bem, obrigada! E você?",
      type: "text",
      createdAt: "2024-01-15T20:05:00Z",
      isRead: true,
    },
    {
      id: "3",
      senderId: "2",
      receiverId: "1",
      content: "Ótimo! Que tal marcarmos um encontro para o fim de semana?",
      type: "text",
      createdAt: "2024-01-15T20:10:00Z",
      isRead: true,
    },
    {
      id: "4",
      senderId: "1",
      receiverId: "2",
      content: "Adoraria! Vamos conversar sobre os detalhes 😊",
      type: "text",
      createdAt: "2024-01-15T20:15:00Z",
      isRead: true,
    },
    {
      id: "5",
      senderId: "1",
      receiverId: "2",
      content: "Obrigada pela noite incrível! 💕",
      type: "text",
      createdAt: "2024-01-15T23:45:00Z",
      isRead: false,
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[80vh]">
        {/* Conversations List */}
        <Card className="bg-dark-800/50 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Mensagens</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar conversas..."
                className="w-full pl-10 pr-4 py-2 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-1">
              {filteredConversations.map((conversation) => {
                const otherUser =
                  conversation.participants.find((user) => user.id !== "current-user-id") ||
                  conversation.participants[0]
                return (
                  <div
                    key={conversation.id}
                    className={`p-4 cursor-pointer hover:bg-dark-700/50 transition-colors ${
                      selectedConversation?.id === conversation.id ? "bg-dark-700/50" : ""
                    }`}
                    onClick={() => setSelectedConversation(conversation)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div
                          className="w-12 h-12 rounded-full bg-cover bg-center"
                          style={{ backgroundImage: `url(${otherUser.avatar})` }}
                        />
                        {otherUser.isVip && (
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gold-500 rounded-full flex items-center justify-center">
                            <Crown className="h-2 w-2 text-black" />
                          </div>
                        )}
                        {/* Online indicator */}
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-dark-800" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-1">
                          <span className="font-semibold text-white truncate">{otherUser.name}</span>
                          {otherUser.isVerified && <Verified className="h-3 w-3 text-blue-500 fill-current" />}
                          {otherUser.userType === "model" && (
                            <Badge className="bg-primary-500 text-white text-xs">
                              <Shield className="h-2 w-2 mr-1" />
                              Modelo
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-400 text-sm truncate">{conversation.lastMessage.content}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-gray-500 text-xs">23:45</div>
                        {conversation.unreadCount > 0 && (
                          <Badge className="bg-primary-500 text-white text-xs mt-1">{conversation.unreadCount}</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Chat Interface */}
        <div className="lg:col-span-2">
          {selectedConversation ? (
            <Card className="bg-dark-800/50 border-gray-700 h-full flex flex-col">
              {/* Chat Header */}
              <CardHeader className="border-b border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {(() => {
                      const otherUser =
                        selectedConversation.participants.find((user) => user.id !== "current-user-id") ||
                        selectedConversation.participants[0]
                      return (
                        <>
                          <div className="relative">
                            <div
                              className="w-10 h-10 rounded-full bg-cover bg-center"
                              style={{ backgroundImage: `url(${otherUser.avatar})` }}
                            />
                            {otherUser.isVip && (
                              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gold-500 rounded-full flex items-center justify-center">
                                <Crown className="h-2 w-2 text-black" />
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="flex items-center space-x-1">
                              <span className="font-semibold text-white">{otherUser.name}</span>
                              {otherUser.isVerified && <Verified className="h-4 w-4 text-blue-500 fill-current" />}
                            </div>
                            <span className="text-green-500 text-sm">Online agora</span>
                          </div>
                        </>
                      )
                    })()}
                  </div>
                  <div className="flex items-center space-x-2">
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
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 p-4 overflow-y-auto">
                <div className="space-y-4">
                  {mockMessages.map((message) => {
                    const isCurrentUser = message.senderId === "1" // Simulate current user
                    return (
                      <div key={message.id} className={`flex ${isCurrentUser ? "justify-end" : "justify-start"}`}>
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            isCurrentUser ? "bg-primary-600 text-white" : "bg-dark-700 text-gray-300"
                          }`}
                        >
                          <p>{message.content}</p>
                          <div className={`text-xs mt-1 ${isCurrentUser ? "text-gray-200" : "text-gray-500"}`}>
                            {new Date(message.createdAt).toLocaleTimeString("pt-BR", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>

              {/* Message Input */}
              <div className="border-t border-gray-700 p-4">
                <div className="flex items-center space-x-3">
                  <Button variant="ghost" size="sm">
                    <ImageIcon className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Camera className="h-5 w-5" />
                  </Button>
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      placeholder="Digite uma mensagem..."
                      className="w-full px-4 py-2 bg-dark-700 border border-gray-600 rounded-full text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    />
                    <Button variant="ghost" size="sm" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                      <Smile className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="bg-primary-600 hover:bg-primary-700 rounded-full p-2"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="bg-dark-800/50 border-gray-700 h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Send className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Suas mensagens</h3>
                <p className="text-gray-400">Selecione uma conversa para começar a conversar</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
