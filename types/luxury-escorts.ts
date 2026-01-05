export interface LuxuryEscort {
  id: string
  name: string
  age: number
  location: {
    city: string
    state: string
    neighborhood: string
    country?: string
  }
  images: string[]
  description: string
  avatar?: string
  photos?: string[]
  bio?: string
  services: string[]
  rates: {
    hour?: number
    hourly?: number
    overnight: number
    weekend: number
    travel?: number
    events?: number
  }
  availability: {
    days?: string[]
    hours?: string
    schedule?: {
      monday?: { start: string; end: string; available: boolean }
      tuesday?: { start: string; end: string; available: boolean }
      wednesday?: { start: string; end: string; available: boolean }
      thursday?: { start: string; end: string; available: boolean }
      friday?: { start: string; end: string; available: boolean }
      saturday?: { start: string; end: string; available: boolean }
      sunday?: { start: string; end: string; available: boolean }
    }
    [key: string]: any
  }
  languages: string[]
  education: string
  interests: string[]
  verified: boolean
  premium?: boolean
  vip: boolean
  rating: number
  reviews: number
  lastActive: string
  responseTime?: string
  hourlyRate?: number
  bodyType: string
  height: string
  measurements: string
  hairColor: string
  eyeColor: string
  ethnicity: string
  tattoos: boolean
  piercings: boolean
  smoking: boolean
  drinking: boolean
  outcall: boolean
  incall: boolean
  travel: boolean
  companionship: boolean
  dinner: boolean
  events: boolean
  massage: boolean
  fetish: string[]
  kinks: string[]
  limits: string[]
  safetyVerified: boolean
  healthCertified: boolean
  discretion: "high" | "medium" | "standard"
  clientele: "executives" | "celebrities" | "politicians" | "entrepreneurs" | "all"
  minimumBooking: number
  advanceNotice: number
  cancellationPolicy: string
  paymentMethods: string[]
  references: boolean
  screening: boolean
  deposit: number
  contact?: {
    whatsapp?: string
    telegram?: string
    email?: string
  }
  socialMedia: {
    instagram?: string
    twitter?: string
    onlyfans?: string
  }
  specialties: string[]
  wardrobe: string[]
  accessories: string[]
  transportation: string[]
  accommodation: string[]
}

export interface LuxuryEscortFilters {
  location?: {
    city?: string
    state?: string
    neighborhood?: string
  }
  ageRange?: {
    min: number
    max: number
  }
  rateRange?: {
    min: number
    max: number
  }
  services?: string[]
  availability?: string[]
  languages?: string[]
  bodyType?: string[]
  hairColor?: string[]
  eyeColor?: string[]
  ethnicity?: string[]
  verified?: boolean
  vip?: boolean
  rating?: number
  outcall?: boolean
  incall?: boolean
  travel?: boolean
  discretion?: string[]
  clientele?: string[]
  specialties?: string[]
  sortBy?: "rating" | "price" | "age" | "recent" | "popular"
  sortOrder?: "asc" | "desc"
}

export interface LuxuryBooking {
  id: string
  escortId: string
  clientId: string
  date: string
  duration: number
  service: string
  location: string
  rate: number
  deposit: number
  status: "pending" | "confirmed" | "completed" | "cancelled"
  specialRequests: string
  createdAt: string
  updatedAt: string
}

export type EscortFilters = LuxuryEscortFilters
