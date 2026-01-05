"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Calendar, X } from "lucide-react"

export function AgeVerificationModal() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check if user has already verified age
    const hasVerified = localStorage.getItem("age-verified")
    if (!hasVerified) {
      setIsVisible(true)
    }
  }, [])

  const handleVerifyAge = (isAdult: boolean) => {
    if (isAdult) {
      localStorage.setItem("age-verified", "true")
      setIsVisible(false)
    } else {
      // Redirect to a safe site or show message
      window.location.href = "https://www.google.com"
    }
  }

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4">
      <Card className="bg-dark-800 border-red-500 border-2 max-w-md w-full">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle className="h-8 w-8 text-red-500" />
          </div>
          <CardTitle className="text-2xl font-playfair text-white">Verificação de Idade</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
              <h3 className="text-red-400 font-semibold mb-2">⚠️ CONTEÚDO ADULTO +18</h3>
              <p className="text-gray-300 text-sm">
                Este site contém material adulto e é destinado exclusivamente para pessoas maiores de 18 anos.
              </p>
            </div>

            <div className="text-gray-300 text-sm space-y-2">
              <p>• Conteúdo de natureza sexual explícita</p>
              <p>• Serviços de acompanhantes adultos</p>
              <p>• Interações em vídeo chat privado</p>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
              <p className="text-yellow-400 text-sm">
                <Calendar className="h-4 w-4 inline mr-2" />
                Você deve ter 18 anos ou mais para continuar
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              onClick={() => handleVerifyAge(true)}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold"
            >
              ✓ Tenho 18 anos ou mais - ENTRAR
            </Button>

            <Button
              onClick={() => handleVerifyAge(false)}
              variant="outline"
              className="w-full border-red-500 text-red-400 hover:bg-red-500/10"
            >
              <X className="h-4 w-4 mr-2" />
              Sou menor de 18 anos - SAIR
            </Button>
          </div>

          <div className="text-center text-xs text-gray-500">
            <p>Ao continuar, você confirma que:</p>
            <p>• É maior de idade em sua jurisdição</p>
            <p>• Concorda com nossos Termos de Uso</p>
            <p>• Entende a natureza do conteúdo</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
