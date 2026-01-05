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
import { supabase } from "@/lib/supabase"
import { Shield, Crown, Search, CheckCircle, XCircle, Eye, MapPin, Star } from "lucide-react"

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

export default function AdminModelsPage() {
  const [profiles, setProfiles] = useState<any[]>([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(false)

  const loadProfiles = async () => {
    setLoading(true)
    const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true"

    if (demoMode) {
      try {
        const stored = window.localStorage.getItem("demo_model_profiles")
        let list = stored ? JSON.parse(stored) : []

        if (list.length === 0) {
          list = [
            {
              id: "profile_1",
              user_id: "model_1",
              artistic_name: "Isabella",
              location_city: "São Paulo",
              location_state: "SP",
              is_online: true,
              services: ["Acompanhante", "Jantar", "Eventos"],
              created_at: new Date().toISOString(),
              users: {
                id: "model_1",
                name: "Modelo Teste",
                email: "modelo@email.com",
                is_verified: true,
                is_premium: true,
                status: "active"
              },
              primaryPhoto: {
                photo_url: "/placeholder.svg?height=400&width=300",
                is_primary: true
              }
            },
            {
              id: "profile_2",
              user_id: "model_2",
              artistic_name: "Camila",
              location_city: "Rio de Janeiro",
              location_state: "RJ",
              is_online: false,
              services: ["Modelo", "Influencer"],
              created_at: new Date(Date.now() - 86400000).toISOString(),
              users: {
                id: "model_2",
                name: "Camila Rodriguez",
                email: "camila@email.com",
                is_verified: true,
                is_premium: false,
                status: "active"
              },
              primaryPhoto: {
                photo_url: "/placeholder.svg?height=400&width=300",
                is_primary: true
              }
            }
          ]
          window.localStorage.setItem("demo_model_profiles", JSON.stringify(list))
        }

        if (search) {
          const s = search.toLowerCase()
          list = list.filter((p: any) => 
            (p.artistic_name || "").toLowerCase().includes(s) ||
            (p.location_city || "").toLowerCase().includes(s) ||
            (p.location_state || "").toLowerCase().includes(s)
          )
        }
        setProfiles(list)
      } catch (e) {
        console.error("Demo load profiles error", e)
      }
      setLoading(false)
      return
    }

    let query = supabase
      .from("model_profiles")
      .select(
        `
        *,
        users:users!inner(id, name, email, is_verified, is_premium, status),
        model_photos(photo_url, is_primary, order_index)
      `
      )
      .order("created_at", { ascending: false })
      .limit(100)

    const { data } = await query
    const list = (data || []) as any[]
    const enriched = list.map((p) => {
      const primaryPhoto =
        (p.model_photos || []).find((ph: any) => ph.is_primary) || (p.model_photos || [])[0] || null
      return { ...p, primaryPhoto }
    })
    setProfiles(enriched)
    setLoading(false)
  }

  useEffect(() => {
    loadProfiles()
  }, [])

  const updateDemoProfile = (profileId: string, updates: any) => {
    try {
      const stored = window.localStorage.getItem("demo_model_profiles")
      if (stored) {
        const list = JSON.parse(stored)
        const newList = list.map((p: any) => p.id === profileId ? { ...p, ...updates } : p)
        window.localStorage.setItem("demo_model_profiles", JSON.stringify(newList))
        loadProfiles()
      }
    } catch (e) { console.error(e) }
  }

  const updateDemoUserInProfile = (userId: string, updates: any) => {
    try {
      const stored = window.localStorage.getItem("demo_model_profiles")
      if (stored) {
        const list = JSON.parse(stored)
        const newList = list.map((p: any) => 
          p.users?.id === userId 
            ? { ...p, users: { ...p.users, ...updates } } 
            : p
        )
        window.localStorage.setItem("demo_model_profiles", JSON.stringify(newList))
        loadProfiles()
      }
    } catch (e) { console.error(e) }
  }

  const toggleVerify = async (userId: string, current: boolean) => {
    if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
      updateDemoUserInProfile(userId, { is_verified: !current })
      return
    }
    await supabase.from("users").update({ is_verified: !current }).eq("id", userId)
    await loadProfiles()
  }

  const togglePremium = async (userId: string, current: boolean) => {
    if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
      updateDemoUserInProfile(userId, { is_premium: !current })
      return
    }
    await supabase.from("users").update({ is_premium: !current }).eq("id", userId)
    await loadProfiles()
  }

  const toggleStatus = async (userId: string, current: string | null) => {
    const next = current === "suspended" ? "active" : "suspended"
    if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
      updateDemoUserInProfile(userId, { status: next })
      return
    }
    await supabase.from("users").update({ status: next }).eq("id", userId)
    await loadProfiles()
  }

  const toggleOnline = async (profileId: string, current: boolean) => {
    if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
      updateDemoProfile(profileId, { is_online: !current })
      return
    }
    await supabase.from("model_profiles").update({ is_online: !current }).eq("id", profileId)
    await loadProfiles()
  }

  const filtered = profiles.filter((p) => {
    if (!search) return true
    const text =
      `${p.artistic_name || ""} ${p.location_city || ""} ${p.location_state || ""} ${p.users?.name || ""}`.toLowerCase()
    return text.includes(search.toLowerCase())
  })

  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <AdminGuard>
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Crown className="h-6 w-6 text-gold-400" />
              <h1 className="text-3xl font-bold text-white">Gestão de Modelos</h1>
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
                    placeholder="Buscar por nome artístico, cidade ou estado"
                    className="pl-10 bg-dark-700 border-gray-600 text-white"
                  />
                </div>
                <Button onClick={loadProfiles} className="bg-primary-600 hover:bg-primary-700">
                  Buscar
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <Card key={p.id} className="bg-dark-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-dark-700">
                        {p.primaryPhoto ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.primaryPhoto.photo_url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-500">IMG</div>
                        )}
                      </div>
                      <span>{p.artistic_name || "Sem nome artístico"}</span>
                    </div>
                    <div className="flex gap-2">
                      {p.users?.is_verified && (
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Verificado</Badge>
                      )}
                      {p.users?.is_premium && (
                        <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30">Premium</Badge>
                      )}
                      {p.users?.status === "suspended" && (
                        <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Suspenso</Badge>
                      )}
                      {p.is_online && (
                        <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Online</Badge>
                      )}
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2 text-gray-300">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span>
                      {p.location_city || "Cidade"} - {p.location_state || "UF"}
                    </span>
                  </div>
                  {p.services?.length ? (
                    <div className="flex flex-wrap gap-2">
                      {p.services.slice(0, 4).map((s: string, idx: number) => (
                        <Badge key={idx} className="bg-dark-700 border-gray-600 text-gray-200">
                          {s}
                        </Badge>
                      ))}
                      {p.services.length > 4 && (
                        <Badge className="bg-dark-700 border-gray-600 text-gray-300">+{p.services.length - 4}</Badge>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-gray-400">
                      <Star className="h-4 w-4" />
                      <span>Sem serviços cadastrados</span>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <Button variant="outline" className="border-gray-700" asChild>
                      <a href={`/profile/${p.user_id}`}>Ver Perfil</a>
                    </Button>
                    <Button
                      variant="outline"
                      className="border-gray-700"
                      onClick={() => toggleOnline(p.id, !!p.is_online)}
                    >
                      {p.is_online ? (
                        <>
                          <XCircle className="h-4 w-4 mr-2" />
                          Offline
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Online
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      className="border-gray-700"
                      onClick={() => toggleVerify(p.users?.id, !!p.users?.is_verified)}
                    >
                      {p.users?.is_verified ? (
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
                      onClick={() => togglePremium(p.users?.id, !!p.users?.is_premium)}
                    >
                      {p.users?.is_premium ? "Remover Premium" : "Tornar Premium"}
                    </Button>
                    <Button
                      variant="outline"
                      className="border-gray-700"
                      onClick={() => toggleStatus(p.users?.id, p.users?.status)}
                    >
                      {p.users?.status === "suspended" ? "Ativar" : "Suspender"}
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
