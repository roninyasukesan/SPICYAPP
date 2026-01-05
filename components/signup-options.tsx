"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Crown, User, ArrowRight, CheckCircle, Star, Heart } from "lucide-react"
import { ClientSignupForm } from "@/components/client-signup-form"
import { ModelSignupForm } from "@/components/model-signup-form"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"

export function SignupOptions() {
  const [selectedType, setSelectedType] = useState<"client" | "model" | null>(null)
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  // Redirect if already authenticated
  if (isAuthenticated) {
    router.push("/dashboard")
    return null
  }

  if (selectedType === "client") {
    return <ClientSignupForm onBack={() => setSelectedType(null)} />
  }

  if (selectedType === "model") {
    return <ModelSignupForm onBack={() => setSelectedType(null)} />
  }

  return (
    <section className="py-16 min-h-[80vh] flex items-center">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-4">Escolha seu Tipo de Conta</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Selecione a opção que melhor se adequa ao seu perfil e comece a aproveitar nossa plataforma premium
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Client Card */}
          <Card className="bg-dark-800/50 border-gray-700 hover:border-primary-500/50 transition-all duration-300 group cursor-pointer">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto w-20 h-20 bg-primary-600/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary-600/30 transition-colors">
                <User className="h-10 w-10 text-primary-500" />
              </div>
              <CardTitle className="text-2xl font-playfair text-white mb-2">Conta de Cliente</CardTitle>
              <p className="text-gray-400">Para quem busca experiências premium e exclusivas</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>Acesso a perfis verificados de acompanhantes</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>Sistema de agendamento integrado</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>Chat privado e seguro</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>Avaliações e reviews confiáveis</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>1000 SpicyCoins de bônus</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400">Taxa de cadastro:</span>
                  <span className="text-2xl font-bold text-green-500">GRÁTIS</span>
                </div>
                <Button
                  className="w-full bg-primary-600 hover:bg-primary-700 group"
                  onClick={() => setSelectedType("client")}
                >
                  Criar Conta de Cliente
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Model Card */}
          <Card className="bg-gradient-to-br from-gold-900/20 to-red-900/20 border-gold-500/30 hover:border-gold-500/50 transition-all duration-300 group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-l from-gold-500 to-red-500 text-black px-4 py-1 text-sm font-bold">
              PREMIUM
            </div>
            <CardHeader className="text-center pb-6">
              <div className="mx-auto w-20 h-20 bg-gold-500/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-gold-500/30 transition-colors">
                <Crown className="h-10 w-10 text-gold-500" />
              </div>
              <CardTitle className="text-2xl font-playfair text-white mb-2 flex items-center justify-center">
                Conta de Modelo
                <Star className="h-5 w-5 text-gold-500 ml-2" />
              </CardTitle>
              <p className="text-gray-400">Para profissionais que desejam monetizar seu trabalho</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-gold-500 mr-3 flex-shrink-0" />
                  <span>Perfil premium com destaque</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-gold-500 mr-3 flex-shrink-0" />
                  <span>Sistema de agendamento profissional</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-gold-500 mr-3 flex-shrink-0" />
                  <span>Galeria de fotos ilimitada</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-gold-500 mr-3 flex-shrink-0" />
                  <span>Ferramentas de monetização</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-gold-500 mr-3 flex-shrink-0" />
                  <span>Suporte prioritário 24/7</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-gold-500 mr-3 flex-shrink-0" />
                  <span>Verificação de segurança</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gold-500/30">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400">Taxa de cadastro:</span>
                  <span className="text-2xl font-bold text-gold-500">GRÁTIS</span>
                </div>
                <div className="text-center mb-4">
                  <div className="text-sm text-gold-400 flex items-center justify-center">
                    <Heart className="h-4 w-4 mr-1" />
                    Ganhe até R$ 10.000/mês
                  </div>
                </div>
                <Button
                  className="w-full bg-gradient-to-r from-gold-600 to-red-600 hover:from-gold-700 hover:to-red-700 text-black font-semibold group"
                  onClick={() => setSelectedType("model")}
                >
                  Criar Perfil de Modelo
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">
            Já tem uma conta?{" "}
            <Button variant="link" className="text-primary-400 hover:text-primary-300 p-0">
              Faça login aqui
            </Button>
          </p>
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
            <span>✓ 100% Seguro e Confidencial</span>
            <span>✓ Verificação em 24h</span>
            <span>✓ Suporte 24/7</span>
          </div>
        </div>
      </div>
    </section>
  )
}
