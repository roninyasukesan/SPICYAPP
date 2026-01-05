"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { Eye, EyeOff, Mail, Lock, User, Phone } from "lucide-react"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

interface LoginDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function LoginDialog({ open, onOpenChange }: LoginDialogProps) {
  const { login, register, isLoading, user } = useAuth()
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  })
  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "client" as "client" | "model",
    phone: "",
    age: "",
  })

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!loginForm.email || !loginForm.password) {
      toast.error("Preencha todos os campos")
      return
    }

    const success = await login(loginForm)
    if (success) {
      onOpenChange(false)
      setLoginForm({ email: "", password: "" })
      const role = (user as any)?.userType ?? (user as any)?.user_type
      if (role === "admin" || role === "model" || role === "client") {
        router.push(`/dashboard/${role}`)
      } else {
        router.push("/dashboard")
      }
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!registerForm.name || !registerForm.email || !registerForm.password) {
      toast.error("Preencha todos os campos obrigatórios")
      return
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      toast.error("As senhas não coincidem")
      return
    }

    if (registerForm.password.length < 6) {
      toast.error("A senha deve ter pelo menos 6 caracteres")
      return
    }

    const success = await register({
      name: registerForm.name,
      email: registerForm.email,
      password: registerForm.password,
      userType: registerForm.userType,
      phone: registerForm.phone || undefined,
      age: registerForm.age ? Number.parseInt(registerForm.age) : undefined,
    })

    if (success) {
      onOpenChange(false)
      setRegisterForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        userType: "client",
        phone: "",
        age: "",
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-dark-800 border-gray-700 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">Bem-vindo ao SpicyModels</DialogTitle>
          <DialogDescription className="text-gray-400 text-center">
            Entre na sua conta ou crie uma nova para continuar
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-dark-700">
            <TabsTrigger value="login">Entrar</TabsTrigger>
            <TabsTrigger value="register">Cadastrar</TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email" className="text-gray-300 flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  E-mail
                </Label>
                <Input
                  id="login-email"
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  className="bg-dark-700 border-gray-600 text-white"
                  placeholder="seu@email.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password" className="text-gray-300 flex items-center">
                  <Lock className="h-4 w-4 mr-2" />
                  Senha
                </Label>
                <div className="relative">
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    className="bg-dark-700 border-gray-600 text-white pr-10"
                    placeholder="Sua senha"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <Button type="submit" className="w-full bg-primary-600 hover:bg-primary-700" disabled={isLoading}>
                {isLoading ? "Entrando..." : "Entrar"}
              </Button>

              <div className="text-center">
                <Button variant="link" className="text-primary-400 hover:text-primary-300">
                  Esqueceu sua senha?
                </Button>
              </div>
            </form>
          </TabsContent>

          <TabsContent value="register" className="space-y-4">
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant={registerForm.userType === "client" ? "default" : "outline"}
                  className={registerForm.userType === "client" ? "bg-primary-600" : "border-gray-600 bg-transparent"}
                  onClick={() => setRegisterForm({ ...registerForm, userType: "client" })}
                >
                  <User className="h-4 w-4 mr-2" />
                  Cliente
                </Button>
                <Button
                  type="button"
                  variant={registerForm.userType === "model" ? "default" : "outline"}
                  className={registerForm.userType === "model" ? "bg-gold-600" : "border-gray-600 bg-transparent"}
                  onClick={() => setRegisterForm({ ...registerForm, userType: "model" })}
                >
                  Modelo
                </Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="register-name" className="text-gray-300">
                  Nome Completo *
                </Label>
                <Input
                  id="register-name"
                  type="text"
                  value={registerForm.name}
                  onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                  className="bg-dark-700 border-gray-600 text-white"
                  placeholder="Seu nome completo"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="register-email" className="text-gray-300">
                  E-mail *
                </Label>
                <Input
                  id="register-email"
                  type="email"
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                  className="bg-dark-700 border-gray-600 text-white"
                  placeholder="seu@email.com"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="register-phone" className="text-gray-300 flex items-center">
                    <Phone className="h-4 w-4 mr-2" />
                    Telefone
                  </Label>
                  <Input
                    id="register-phone"
                    type="tel"
                    value={registerForm.phone}
                    onChange={(e) => setRegisterForm({ ...registerForm, phone: e.target.value })}
                    className="bg-dark-700 border-gray-600 text-white"
                    placeholder="(11) 99999-9999"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="register-age" className="text-gray-300">
                    Idade
                  </Label>
                  <Input
                    id="register-age"
                    type="number"
                    min="18"
                    value={registerForm.age}
                    onChange={(e) => setRegisterForm({ ...registerForm, age: e.target.value })}
                    className="bg-dark-700 border-gray-600 text-white"
                    placeholder="18+"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="register-password" className="text-gray-300">
                  Senha *
                </Label>
                <Input
                  id="register-password"
                  type="password"
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                  className="bg-dark-700 border-gray-600 text-white"
                  placeholder="Mínimo 6 caracteres"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="register-confirm-password" className="text-gray-300">
                  Confirmar Senha *
                </Label>
                <Input
                  id="register-confirm-password"
                  type="password"
                  value={registerForm.confirmPassword}
                  onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                  className="bg-dark-700 border-gray-600 text-white"
                  placeholder="Confirme sua senha"
                  required
                />
              </div>

              <div className="text-xs text-gray-400">
                Ao criar uma conta, você concorda com nossos{" "}
                <a href="/termos" className="text-primary-400 hover:underline">
                  Termos de Uso
                </a>{" "}
                e{" "}
                <a href="/privacidade" className="text-primary-400 hover:underline">
                  Política de Privacidade
                </a>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-primary-600 to-gold-600 hover:from-primary-700 hover:to-gold-700"
                disabled={isLoading}
              >
                {isLoading ? "Criando conta..." : "Criar Conta"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
