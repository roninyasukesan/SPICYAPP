export interface User {
  id: string
  email: string
  name: string
  userType: "client" | "model"
  avatar?: string
  isVerified: boolean
  createdAt: string
  updatedAt: string
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  name: string
  userType: "client" | "model"
  phone?: string
  age?: number
}
