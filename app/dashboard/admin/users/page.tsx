import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Shield, User, Search, CheckCircle, XCircle } from "lucide-react"

function AdminGuard({ children }: { children: React.ReactNode }) {
  "use client"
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

export default function AdminUsersPage() {
  "use client"
  const [users, setUsers] = useState<any[]>([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(false)

  const loadUsers = async () => {
    setLoading(true)
    const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true"

    if (demoMode) {
      // Demo mode logic
      try {
        const stored = window.localStorage.getItem("demo_users_list")
        let list = stored ? JSON.parse(stored) : []
        
        // Seed if empty
        if (list.length === 0) {
          list = [
            {
              id: "client_1",
              name: "Cliente Teste",
              email: "cliente@email.com",
              user_type: "client",
              is_verified: true,
              is_premium: false,
              status: "active",
              created_at: new Date().toISOString()
            },
            {
              id: "model_1",
              name: "Modelo Teste",
              email: "modelo@email.com",
              user_type: "model",
              is_verified: true,
              is_premium: true,
              status: "active",
              created_at: new Date().toISOString()
            },
            {
              id: "user_2",
              name: "João Silva",
              email: "joao@example.com",
              user_type: "client",
              is_verified: false,
              is_premium: false,
              status: "active",
              created_at: new Date(Date.now() - 86400000).toISOString()
            }
          ]
          window.localStorage.setItem("demo_users_list", JSON.stringify(list))
        }
        
        if (search) {
          list = list.filter((u: any) => 
            u.name?.toLowerCase().includes(search.toLowerCase()) || 
            u.email?.toLowerCase().includes(search.toLowerCase())
          )
        }
        setUsers(list)
      } catch (e) {
        console.error("Demo load error", e)
      }
      setLoading(false)
      return
    }

    let query = supabase.from("users").select("*").order("created_at", { ascending: false }).limit(100)
    if (search) {
      query = query.ilike("name", `%${search}%`)
    }
    const { data } = await query
    setUsers(data || [])
    setLoading(false)
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const updateDemoUser = (id: string, updates: any) => {
    try {
      const stored = window.localStorage.getItem("demo_users_list")
      if (stored) {
        const list = JSON.parse(stored)
        const newList = list.map((u: any) => u.id === id ? { ...u, ...updates } : u)
        window.localStorage.setItem("demo_users_list", JSON.stringify(newList))
        loadUsers()
      }
    } catch (e) {
      console.error("Demo update error", e)
    }
  }

  const toggleVerify = async (id: string, current: boolean) => {
    if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
      updateDemoUser(id, { is_verified: !current })
      return
    }
    await supabase.from("users").update({ is_verified: !current }).eq("id", id)
    await loadUsers()
  }

  const togglePremium = async (id: string, current: boolean) => {
    if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
      updateDemoUser(id, { is_premium: !current })
      return
    }
    await supabase.from("users").update({ is_premium: !current }).eq("id", id)
    await loadUsers()
  }

  const toggleStatus = async (id: string, current: string | null) => {
    const next = current === "suspended" ? "active" : "suspended"
    if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
      updateDemoUser(id, { status: next })
      return
    }
    await supabase.from("users").update({ status: next }).eq("id", id)
    await loadUsers()
  }

  const filtered = users.filter((u) => {
    if (!search) return true
    return u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <AdminGuard>
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <User className="h-6 w-6 text-white" />
              <h1 className="text-3xl font-bold text-white">Gestão de Usuários</h1>
            </div>
            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
              <Shield className="h-3 w-3 mr-1" />
              Admin
            </Badge>
          </div>

          <Card className="bg-dark-800 border-gray-700 mb-6">
            <CardContent className="p-6">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar por nome ou email"
                    className="pl-10 bg-dark-700 border-gray-600 text-white"
                  />
                </div>
                <Button onClick={loadUsers} className="bg-primary-600 hover:bg-primary-700">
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
                    <span>{u.name || "Sem nome"}</span>
                    <div className="flex gap-2">
                      {u.is_verified && (
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Verificado</Badge>
                      )}
                      {u.is_premium && (
                        <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30">Premium</Badge>
                      )}
                      {u.status === "suspended" && (
                        <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Suspenso</Badge>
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
                      onClick={() => toggleVerify(u.id, u.is_verified)}
                    >
                      {u.is_verified ? (
                        <>
                          <XCircle className="h-4 w-4 mr-2" />
                          Remover Verificação
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Verificar
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      className="border-gray-700"
                      onClick={() => togglePremium(u.id, u.is_premium)}
                    >
                      {u.is_premium ? "Remover Premium" : "Tornar Premium"}
                    </Button>
                    <Button variant="outline" className="border-gray-700" onClick={() => toggleStatus(u.id, u.status)}>
                      {u.status === "suspended" ? "Ativar" : "Suspender"}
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

