"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import {
  User,
  Calendar,
  MessageCircle,
  Coins,
  Heart,
  Star,
  Eye,
  Settings,
  Crown,
  Shield,
  Wallet,
  BarChart3,
} from "lucide-react"
import { coinsApi, bookingApi } from "@/lib/api"
import { toast } from "sonner"

export function DashboardInterface() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()
  const [wallet, setWallet] = useState<any>(null)
  const [bookings, setBookings] = useState<any[]>([])
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalEarnings: 0,
    profileViews: 0,
    rating: 0,
  })

  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      router.push("/")
      return
    }

    if (user) {
      loadDashboardData()
    }
  }, [user, isAuthenticated, isLoading, router])

  const loadDashboardData = async () => {
    if (!user) return

    try {
      // Load wallet
      const walletData = await coinsApi.getWallet(user.id)
      setWallet(walletData)

      // Load bookings
      const role = (user as any)?.userType ?? (user as any)?.user_type
      const bookingsData = await bookingApi.getByUser(user.id, role)
      setBookings(bookingsData || [])

      // Calculate stats
      if (((user as any)?.userType ?? (user as any)?.user_type) === "model") {
        setStats({
          totalBookings: bookingsData?.length || 0,
          totalEarnings: walletData?.total_earned || 0,
          profileViews: 1250, // Mock data
          rating: 4.8, // Mock data
        })
      }
    } catch (error) {
      console.error("Error loading dashboard data:", error)
      toast.error("Erro ao carregar dados do dashboard")
    }
  }

  const [myContent, setMyContent] = useState<any[]>([])

  useEffect(() => {
    if (user && process.env.NEXT_PUBLIC_DEMO_MODE === "true" && ((user as any)?.userType === "model" || (user as any)?.user_type === "model")) {
      try {
        const stored = window.localStorage.getItem(`demo_content_${user.id}`)
        if (stored) {
          setMyContent(JSON.parse(stored))
        }
      } catch (e) { console.error(e) }
    }
  }, [user])

  const handleAddContent = () => {
    const url = prompt("URL da imagem/conteúdo (simulação):", "https://via.placeholder.com/300")
    if (url) {
      const newContent = {
        id: Date.now(),
        url,
        type: "image",
        created_at: new Date().toISOString()
      }
      const updated = [newContent, ...myContent]
      setMyContent(updated)
      if (process.env.NEXT_PUBLIC_DEMO_MODE === "true" && user) {
        window.localStorage.setItem(`demo_content_${user.id}`, JSON.stringify(updated))
        toast.success("Conteúdo adicionado (demo persistence)")
      }
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Carregando dashboard...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return null
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Olá, {user.name}! 👋</h1>
          <p className="text-gray-400">
            {(((user as any)?.userType ?? (user as any)?.user_type) === "model")
              ? "Gerencie seu perfil e acompanhe seus ganhos"
              : "Acompanhe suas atividades e agendamentos"}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge
            className={`${
              (((user as any)?.userType ?? (user as any)?.user_type) === "model")
                ? "bg-gold-500/20 text-gold-400 border-gold-500/30"
                : "bg-primary-500/20 text-primary-400 border-primary-500/30"
            }`}
          >
            {(((user as any)?.userType ?? (user as any)?.user_type) === "model") ? (
              <>
                <Crown className="h-3 w-3 mr-1" />
                Modelo
              </>
            ) : (
              <>
                <User className="h-3 w-3 mr-1" />
                Cliente
              </>
            )}
          </Badge>
          {user.isVerified && (
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
              <Shield className="h-3 w-3 mr-1" />
              Verificado
            </Badge>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-dark-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">SpicyCoins</p>
                <p className="text-2xl font-bold text-white">{wallet?.balance?.toLocaleString() || "0"}</p>
              </div>
              <div className="w-12 h-12 bg-gold-500/20 rounded-full flex items-center justify-center">
                <Coins className="h-6 w-6 text-gold-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-dark-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">{user.userType === "model" ? "Agendamentos" : "Reservas"}</p>
                <p className="text-2xl font-bold text-white">{stats.totalBookings}</p>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                <Calendar className="h-6 w-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        {user.userType === "model" && (
          <>
            <Card className="bg-dark-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Visualizações</p>
                    <p className="text-2xl font-bold text-white">{stats.profileViews.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                    <Eye className="h-6 w-6 text-purple-500" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-dark-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Avaliação</p>
                    <p className="text-2xl font-bold text-white">{stats.rating}</p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center">
                    <Star className="h-6 w-6 text-yellow-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {user.userType === "client" && (
          <Card className="bg-dark-800 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Favoritos</p>
                  <p className="text-2xl font-bold text-white">
                    {(() => {
                      try {
                        const stored = typeof window !== "undefined" ? window.localStorage.getItem("likes") : "[]"
                        const arr = stored ? JSON.parse(stored) : []
                        return Array.isArray(arr) ? arr.length : 0
                      } catch {
                        return 0
                      }
                    })()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
                  <Heart className="h-6 w-6 text-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-dark-800 border-gray-700">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="bookings">{user.userType === "model" ? "Agendamentos" : "Minhas Reservas"}</TabsTrigger>
          {(((user as any)?.userType ?? (user as any)?.user_type) === "model") && (
            <TabsTrigger value="content">Conteúdo</TabsTrigger>
          )}
          <TabsTrigger value="messages">Mensagens</TabsTrigger>
          <TabsTrigger value="settings">Configurações</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <Card className="bg-dark-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Atividade Recente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {bookings.slice(0, 5).map((booking, index) => (
                    <div
                      key={booking.id || index}
                      className="flex items-center justify-between p-3 bg-dark-700 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <div>
                          <p className="text-white text-sm font-medium">
                            {user.userType === "model" ? "Nova reserva" : "Agendamento confirmado"}
                          </p>
                          <p className="text-gray-400 text-xs">
                            {new Date(booking.created_at).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                      </div>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">{booking.status}</Badge>
                    </div>
                  ))}
                  {bookings.length === 0 && (
                    <div className="text-center py-8 text-gray-400">
                      <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Nenhuma atividade recente</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-dark-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Ações Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  className="w-full bg-primary-600 hover:bg-primary-700"
                  onClick={() => router.push("/social/explore")}
                >
                  <Wallet className="h-4 w-4 mr-2" />
                  Gerenciar SpicyCoins
                </Button>

                <Button
                  variant="outline"
                  className="w-full border-gray-600 bg-transparent"
                  onClick={() => router.push("/social/messages")}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Ver Mensagens
                </Button>

                {user.userType === "model" ? (
                  <Button
                    variant="outline"
                    className="w-full border-gold-600 text-gold-400 bg-transparent"
                    onClick={() => router.push(`/profile/${user.id}`)}
                  >
                    <Crown className="h-4 w-4 mr-2" />
                    Editar Perfil
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full border-gray-600 bg-transparent"
                    onClick={() => router.push("/busca")}
                  >
                    <User className="h-4 w-4 mr-2" />
                    Buscar Modelos
                  </Button>
                )}

                <Button
                  variant="outline"
                  className="w-full border-gray-600 bg-transparent"
                  onClick={() => router.push("/settings")}
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Configurações
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="bookings">
          <Card className="bg-dark-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">
                {user.userType === "model" ? "Seus Agendamentos" : "Suas Reservas"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {bookings.length > 0 ? (
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="p-4 bg-dark-700 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-white font-semibold">{booking.service}</h4>
                        <Badge
                          className={`${
                            booking.status === "accepted"
                              ? "bg-green-500/20 text-green-400"
                              : booking.status === "pending"
                                ? "bg-yellow-500/20 text-yellow-400"
                                : "bg-gray-500/20 text-gray-400"
                          }`}
                        >
                          {booking.status}
                        </Badge>
                      </div>
                      <div className="text-gray-400 text-sm space-y-1">
                        <p>Data: {new Date(booking.booking_date).toLocaleDateString("pt-BR")}</p>
                        <p>Duração: {booking.duration}h</p>
                        <p>Valor: R$ {booking.total_amount}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Nenhum agendamento encontrado</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content">
          <Card className="bg-dark-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex justify-between items-center">
                <span>Gerenciar Conteúdo</span>
                <Button onClick={handleAddContent} className="bg-primary-600 hover:bg-primary-700">Adicionar Novo</Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {myContent.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {myContent.map((item) => (
                    <div key={item.id} className="relative aspect-square bg-dark-700 rounded-lg overflow-hidden border border-gray-600">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.url} alt="" className="w-full h-full object-cover" />
                      <div className="absolute bottom-0 w-full bg-black/60 text-xs p-1 text-center text-gray-300">
                        {new Date(item.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  <p>Nenhum conteúdo adicionado ainda.</p>
                  <p className="text-sm">Clique em "Adicionar Novo" para simular upload.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="messages">
          <Card className="bg-dark-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <MessageCircle className="h-5 w-5 mr-2" />
                Mensagens
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-gray-400">
                <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="mb-4">Suas conversas aparecerão aqui</p>
                <Button onClick={() => router.push("/social/messages")} className="bg-primary-600 hover:bg-primary-700">
                  Ir para Mensagens
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card className="bg-dark-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Settings className="h-5 w-5 mr-2" />
                Configurações da Conta
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white font-medium mb-2 block">Nome</label>
                    <input
                      type="text"
                      value={user.name}
                      className="w-full p-3 bg-dark-700 border border-gray-600 rounded-lg text-white"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="text-white font-medium mb-2 block">Email</label>
                    <input
                      type="email"
                      value={user.email}
                      className="w-full p-3 bg-dark-700 border border-gray-600 rounded-lg text-white"
                      readOnly
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-dark-700 rounded-lg">
                  <div>
                    <h4 className="text-white font-medium">Notificações por Email</h4>
                    <p className="text-gray-400 text-sm">Receba atualizações sobre suas atividades</p>
                  </div>
                  <input type="checkbox" className="rounded" defaultChecked />
                </div>

                <div className="flex items-center justify-between p-4 bg-dark-700 rounded-lg">
                  <div>
                    <h4 className="text-white font-medium">Perfil Público</h4>
                    <p className="text-gray-400 text-sm">Permitir que outros usuários vejam seu perfil</p>
                  </div>
                  <input type="checkbox" className="rounded" defaultChecked />
                </div>

                <Button className="bg-primary-600 hover:bg-primary-700">Salvar Alterações</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
