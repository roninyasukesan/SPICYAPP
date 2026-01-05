import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SignUpSuccessPage() {
  return (
    <>
      <Header />
      <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="w-full max-w-sm">
          <Card className="bg-dark-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Obrigado por se cadastrar!</CardTitle>
              <CardDescription className="text-gray-400">Verifique seu email para confirmar</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-300 mb-4">
                Você se cadastrou com sucesso. Por favor, verifique seu email para confirmar sua conta antes de fazer
                login.
              </p>
              <Button asChild className="w-full bg-gradient-to-r from-pink-600 to-purple-600">
                <Link href="/">Voltar ao Início</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
