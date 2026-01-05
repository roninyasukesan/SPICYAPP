"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Shield, MessageCircle, Search } from "lucide-react"
import { messagesApi } from "@/lib/api"

function AdminGuard({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isLoading) return
    if (!isAuthenticated) {
      router.replace("/auth/login")
      return
    }
    const role = (user as any)?.userType ?? (user as any)?.user_type
    if (role !== "admin") {
      router.replace("/dashboard")
    }
  }, [isAuthenticated, isLoading, router, user])

  if (!isAuthenticated || !user) return null
  return <>{children}</>
}

export default function AdminSupportPage() {
  const { user } = useAuth()
  const [conversations, setConversations] = useState<any[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [messages, setMessages] = useState<any[]>([])
  const [search, setSearch] = useState("")
  const [newMessage, setNewMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const loadConversations = async () => {
    if (!user) return
    setLoading(true)
    try {
      const data = await messagesApi.getConversations(user.id)
      setConversations(data || [])
    } finally {
      setLoading(false)
    }
  }

  const loadMessages = async (conversationId: string) => {
    setLoading(true)
    try {
      const data = await messagesApi.getMessages(conversationId, 100)
      setMessages(data || [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadConversations()
  }, [user])

  useEffect(() => {
    if (selectedId) {
      loadMessages(selectedId)
    } else {
      setMessages([])
    }
  }, [selectedId])

  const filtered = conversations.filter((c) => {
    if (!search) return true
    const a = c.participant_1_user?.name || ""
    const b = c.participant_2_user?.name || ""
    return a.toLowerCase().includes(search.toLowerCase()) || b.toLowerCase().includes(search.toLowerCase())
  })

  const send = async () => {
    if (!user || !selectedId || !newMessage.trim()) return
    await messagesApi.sendMessage({
      conversation_id: selectedId,
      sender_id: user.id,
      content: newMessage.trim(),
    })
    setNewMessage("")
    await loadMessages(selectedId)
    await loadConversations()
  }

  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <AdminGuard>
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <MessageCircle className="h-6 w-6 text-white" />
              <h1 className="text-3xl font-bold text-white">Suporte por Chat</h1>
            </div>
            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
              <Shield className="h-3 w-3 mr-1" />
              Admin
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="bg-dark-800 border-gray-700 lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-white">Conversas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar por usuário"
                    className="pl-10 bg-dark-700 border-gray-600 text-white"
                  />
                </div>
                <div className="space-y-2">
                  {filtered.map((c) => {
                    const other =
                      c.participant_1_user?.id === user?.id ? c.participant_2_user : c.participant_1_user
                    return (
                      <button
                        key={c.id}
                        onClick={() => setSelectedId(c.id)}
                        className={`w-full p-3 rounded-lg text-left ${
                          selectedId === c.id ? "bg-dark-700 border border-gray-600" : "bg-dark-700/50"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="text-white">{other?.name || "Usuário"}</div>
                          <div className="text-xs text-gray-500">
                            {new Date(c.updated_at).toLocaleString("pt-BR")}
                          </div>
                        </div>
                        <div className="text-sm text-gray-400 line-clamp-1">{c.last_message?.content || ""}</div>
                      </button>
                    )
                  })}
                  {loading && <div className="text-center text-gray-400 mt-4">Carregando...</div>}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-dark-800 border-gray-700 lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-white">Mensagens</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedId ? (
                  <div className="flex flex-col h-[540px]">
                    <div className="flex-1 overflow-y-auto space-y-3 p-2 bg-dark-700 rounded-lg">
                      {messages.map((m) => (
                        <div
                          key={m.id}
                          className={`max-w-[80%] p-3 rounded-lg ${
                            m.sender_id === user?.id ? "ml-auto bg-primary-600/20" : "bg-dark-800"
                          }`}
                        >
                          <div className="text-sm text-gray-300">{m.content}</div>
                          <div className="text-xs text-gray-500 mt-1">
                            {new Date(m.created_at).toLocaleString("pt-BR")}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Digite sua mensagem"
                        className="bg-dark-700 border-gray-600 text-white"
                      />
                      <Button onClick={send} className="bg-primary-600 hover:bg-primary-700">
                        Enviar
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-gray-400">Selecione uma conversa para visualizar as mensagens.</div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </AdminGuard>
      <Footer />
    </div>
  )
}
