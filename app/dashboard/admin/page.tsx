import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Shield, Settings, Users, Wallet, PenSquare, BarChart3 } from "lucide-react"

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

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <AdminGuard>
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Dashboard Admin</h1>
              <p className="text-gray-400">Gerencie usuários, finanças e conteúdo</p>
            </div>
            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
              <Shield className="h-3 w-3 mr-1" />
              Admin
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-dark-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Moderação de Usuários
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-400 text-sm">
                  Aprove/banir usuários e verifique perfis de modelos
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" className="border-gray-700" asChild>
                    <a href="/dashboard/admin/users">Ver Usuários</a>
                  </Button>
                  <Button variant="outline" className="border-gray-700" asChild>
                    <a href="/dashboard/admin/models">Perfis de Modelos</a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-dark-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Wallet className="h-5 w-5 mr-2" />
                  Gestão Financeira
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-400 text-sm">
                  Acompanhe solicitações de saque e pagamentos
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" className="border-gray-700" asChild>
                    <a href="/dashboard/admin/subscriptions">Planos e Assinaturas</a>
                  </Button>
                  <Button variant="outline" className="border-gray-700" asChild>
                    <a href="/spicy-coins">SpicyCoins</a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-dark-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <PenSquare className="h-5 w-5 mr-2" />
                  Editor de Conteúdo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-400 text-sm">
                  Edite conteúdos das páginas, SEO e blog
                </p>
                <Button className="bg-primary-600 hover:bg-primary-700" asChild>
                  <a href="/dashboard/admin/wysiwyg-editor">Abrir WYSIWYG Editor</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-dark-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Suporte por Chat
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-400 text-sm">
                  Atenda usuários e modelos via mensagens
                </p>
                <Button variant="outline" className="border-gray-700" asChild>
                  <a href="/dashboard/admin/support">Abrir Suporte</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-dark-800 border-gray-700 lg:col-span-3">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Métricas da Plataforma
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-dark-700 rounded-lg">
                    <p className="text-gray-400 text-sm">Usuários Ativos</p>
                    <p className="text-2xl font-bold text-white">1.245</p>
                  </div>
                  <div className="p-4 bg-dark-700 rounded-lg">
                    <p className="text-gray-400 text-sm">Receita (30 dias)</p>
                    <p className="text-2xl font-bold text-white">R$ 78.500</p>
                  </div>
                  <div className="p-4 bg-dark-700 rounded-lg">
                    <p className="text-gray-400 text-sm">Modelos Verificados</p>
                    <p className="text-2xl font-bold text-white">312</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </AdminGuard>
      <Footer />
    </div>
  )
}
