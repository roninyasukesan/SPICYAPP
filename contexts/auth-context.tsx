"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import type { User, AuthState, LoginCredentials, RegisterData } from "@/types/auth"
import { toast } from "sonner"

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<boolean>
  register: (data: RegisterData) => Promise<boolean>
  logout: () => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<boolean>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true"
    if (demoMode) {
      try {
        const stored = typeof window !== "undefined" ? window.localStorage.getItem("demo_user") : null
        if (stored) {
          setUser(JSON.parse(stored))
          setIsLoading(false)
          return
        }
      } catch {
        // ignore
      }
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        fetchUserProfile(session.user.id)
      } else {
        setIsLoading(false)
      }
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        await fetchUserProfile(session.user.id)
      } else {
        setUser(null)
        setIsLoading(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const fetchUserProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase.from("users").select("*").eq("id", userId).single()

      if (error) throw error

      setUser(data)
    } catch (error) {
      console.error("Error fetching user profile:", error)
      toast.error("Erro ao carregar perfil do usuário")
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    try {
      setIsLoading(true)
      // Dev-only test logins
      const devNow = new Date().toISOString()
      const devUsers: Record<string, { password: string; data: any }> = {
        "cliente@email.com": {
          password: "cliente1",
          data: {
            id: "dev_client_1",
            email: "cliente@email.com",
            name: "Cliente Teste",
            userType: "client",
            user_type: "client",
            isVerified: true,
            is_verified: true,
            is_premium: false,
            createdAt: devNow,
            updatedAt: devNow,
            created_at: devNow,
            updated_at: devNow,
          },
        },
        "modelo@email.com": {
          password: "modelo1",
          data: {
            id: "dev_model_1",
            email: "modelo@email.com",
            name: "Modelo Teste",
            userType: "model",
            user_type: "model",
            isVerified: true,
            is_verified: true,
            is_premium: true,
            createdAt: devNow,
            updatedAt: devNow,
            created_at: devNow,
            updated_at: devNow,
          },
        },
        "admin@email.com": {
          password: "admin1",
          data: {
            id: "dev_admin_1",
            email: "admin@email.com",
            name: "Admin Teste",
            userType: "admin",
            user_type: "admin",
            isVerified: true,
            is_verified: true,
            is_premium: true,
            createdAt: devNow,
            updatedAt: devNow,
            created_at: devNow,
            updated_at: devNow,
          },
        },
      }
      const devEntry = devUsers[credentials.email]
      if (devEntry && devEntry.password === credentials.password) {
        const demoUser = devEntry.data as User
        setUser(demoUser)
        if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
          try {
            window.localStorage.setItem("demo_user", JSON.stringify(demoUser))
          } catch {
            // ignore
          }
        }
        toast.success("Login de teste realizado com sucesso!")
        return true
      }

      const { data, error } = await supabase.auth.signInWithPassword(credentials)

      if (error) throw error

      toast.success("Login realizado com sucesso!")
      return true
    } catch (error: any) {
      console.error("Login error:", error)
      toast.error(error.message || "Erro ao fazer login")
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (registerData: RegisterData): Promise<boolean> => {
    try {
      setIsLoading(true)

      // Create auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: registerData.email,
        password: registerData.password,
      })

      if (authError) throw authError

      if (authData.user) {
        // Create user profile
        const { error: profileError } = await supabase.from("users").insert({
          id: authData.user.id,
          email: registerData.email,
          name: registerData.name,
          user_type: registerData.userType,
          phone: registerData.phone,
          age: registerData.age,
          is_verified: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })

        if (profileError) throw profileError
      }

      toast.success("Cadastro realizado com sucesso! Verifique seu email.")
      return true
    } catch (error: any) {
      console.error("Register error:", error)
      toast.error(error.message || "Erro ao criar conta")
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async (): Promise<void> => {
    try {
      const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true"
      if (!demoMode) {
        const { error } = await supabase.auth.signOut()
        if (error) throw error
      }

      setUser(null)
      try {
        window.localStorage.removeItem("demo_user")
      } catch {
        // ignore
      }
      toast.success("Logout realizado com sucesso!")
    } catch (error: any) {
      console.error("Logout error:", error)
      toast.error("Erro ao fazer logout")
    }
  }

  const updateProfile = async (data: Partial<User>): Promise<boolean> => {
    try {
      if (!user) return false

      const { error } = await supabase
        .from("users")
        .update({
          ...data,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id)

      if (error) throw error

      setUser({ ...user, ...data })
      toast.success("Perfil atualizado com sucesso!")
      return true
    } catch (error: any) {
      console.error("Update profile error:", error)
      toast.error("Erro ao atualizar perfil")
      return false
    }
  }

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
