"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Shield, Wallet, Search, CheckCircle, XCircle, Users } from "lucide-react"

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

export default function AdminSubscriptionsPage() {
  const [clients, setClients] = useState<any[]>([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(false)
  const monthlyPrice = 29.99

  const loadClients = async () => {
    setLoading(true)
    let query = supabase
      .from("users")
      .select("*")
      .eq("user_type", "client")
      .order("created_at", { ascending: false })
      .limit(200)
    const { data } = await query
    setClients(data || [])
    setLoading(false)
  }

  useEffect(() => {
    loadClients()
  }, [])

  const filtered = useMemo(() => {
    const base = clients
    if (!search) return base
    return base.filter(
      (u) => u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase())
    )
  }, [clients, search])

  const premiumCount = clients.filter((u) => u.is_premium).length
  const monthlyRevenue = (premiumCount * monthlyPrice).toFixed(2)

  const togglePremium = async (id: string, current: boolean) => {
    await supabase.from("users").update({ is_premium: !current }).eq("id", id)
    await loadClients()
  }

  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <AdminGuard>
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Wallet className="h-6 w-6 text-white" />
              <h1 className="text-3xl font-bold text-white">Planos e Assinaturas</h1>
            </div>
            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
              <Shield className="h-3 w-3 mr-1" />
              Admin
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <Card className="bg-dark-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Assinantes Premium</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{premiumCount}</div>
                <div className="text-gray-400 text-sm">Clientes com assinatura ativa</div>
              </CardContent>
            </Card>
            <Card className="bg-dark-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Receita Mensal Estimada</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">R$ {monthlyRevenue}</div>
                <div className="text-gray-400 text-sm">Base: R$ {monthlyPrice.toFixed(2)} por assinatura</div>
              </CardContent>
            </Card>
            <Card className="bg-dark-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Total de Clientes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{clients.length}</div>
                <div className="text-gray-400 text-sm">Registrados na plataforma</div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-dark-800 border-gray-700 mb-6">
            <CardContent className="p-6">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar clientes por nome ou email"
                    className="pl-10 bg-dark-700 border-gray-600 text-white"
                  />
                </div>
                <Button onClick={loadClients} className="bg-primary-600 hover:bg-primary-700">
                  Buscar
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((u) => (
              <Card key={u.id} className="bg-dark-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-white" />
                      <span>{u.name || "Sem nome"}</span>
                    </div>
                    <div className="flex gap-2">
                      {u.is_premium && (
                        <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30">Premium</Badge>
                      )}
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-gray-400 text-sm">{u.email}</div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="border-gray-700"
                      onClick={() => togglePremium(u.id, u.is_premium)}
                    >
                      {u.is_premium ? (
                        <>
                          <XCircle className="h-4 w-4 mr-2" />
                          Remover Premium
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Ativar Premium
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          {loading && <div className="text-center text-gray-400 mt-6">Carregando...</div>}
        </div>
      </AdminGuard>
      <Footer />
    </div>
  )
}
