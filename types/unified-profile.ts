export interface UnifiedModel {
  id: string
  // Informações Básicas
  personalInfo: {
    artisticName: string
    realName?: string
    age: number
    dateOfBirth: string
    nationality: string
    languages: string[]
    location: {
      country: string
      state: string
      city: string
      neighborhood: string
      coordinates?: {
        lat: number
        lng: number
      }
    }
  }

  // Aparência
  appearance: {
    height: string
    weight?: string
    measurements: string
    bodyType: string
    hairColor: string
    eyeColor: string
    ethnicity: string
    tattoos: boolean
    piercings: boolean
    distinctiveFeatures?: string[]
  }

  // Mídia
  media: {
    profilePhoto: string
    coverPhoto: string
    gallery: {
      id: string
      url: string
      type: "photo" | "video"
      title?: string
      description?: string
      isPublic: boolean
      isPremium: boolean
      price?: number
      uploadDate: string
    }[]
    verificationPhotos: string[]
  }

  // Verificação e Segurança
  verification: {
    identityVerified: boolean
    ageVerified: boolean
    addressVerified: boolean
    phoneVerified: boolean
    emailVerified: boolean
    healthCertified: boolean
    backgroundCheck: boolean
    verificationDate?: string
    verificationLevel: "basic" | "standard" | "premium" | "vip"
  }

  // Plataformas Ativas
  platforms: {
    luxuryEscort: {
      active: boolean
      services: string[]
      rates: {
        hourly: number
        overnight: number
        weekend: number
        travel: number
        events: number
      }
      availability: {
        schedule: {
          [key: string]: {
            start: string
            end: string
            available: boolean
          }
        }
        timezone: string
        advanceNotice: number
        minimumBooking: number
      }
      preferences: {
        clientele: string[]
        locations: string[]
        outcall: boolean
        incall: boolean
        travel: boolean
        discretionLevel: "standard" | "high" | "maximum"
      }
      policies: {
        cancellation: string
        deposit: number
        screening: boolean
        references: boolean
        paymentMethods: string[]
      }
    }

    contentCreator: {
      active: boolean
      username: string
      categories: string[]
      tags: string[]
      subscription: {
        monthly: number
        yearly: number
        lifetime: number
      }
      customContent: {
        enabled: boolean
        basePrice: number
        deliveryTime: string
      }
      tips: {
        enabled: boolean
        minimum: number
        suggested: number[]
      }
      liveShows: {
        enabled: boolean
        pricePerMinute: number
        minimumDuration: number
      }
      messaging: {
        enabled: boolean
        pricePerMessage: number
        responseTime: string
      }
    }

    spicyTube: {
      active: boolean
      channelName: string
      monetization: {
        adsEnabled: boolean
        subscriptionRequired: boolean
        tipJar: boolean
        premiumContent: boolean
      }
      streaming: {
        equipment: {
          camera: string
          microphone: string
          lighting: string
          software: string
        }
        schedule: {
          [key: string]: {
            start: string
            end: string
            title: string
            description: string
          }[]
        }
        categories: string[]
      }
    }
  }

  // Estatísticas Gerais
  stats: {
    totalViews: number
    totalLikes: number
    totalFollowers: number
    totalEarnings: number
    averageRating: number
    totalReviews: number
    responseRate: number
    responseTime: string
    completionRate: number
    repeatClientRate: number
    joinDate: string
    lastActive: string
    profileViews: number
    profileLikes: number
  }

  // Configurações de Conta
  account: {
    email: string
    phone: string
    socialMedia: {
      instagram?: string
      twitter?: string
      tiktok?: string
      onlyfans?: string
      website?: string
    }
    notifications: {
      email: boolean
      sms: boolean
      push: boolean
      marketing: boolean
    }
    privacy: {
      showLocation: boolean
      showAge: boolean
      showOnlineStatus: boolean
      allowMessages: boolean
      requireVerification: boolean
    }
    safety: {
      blockedUsers: string[]
      reportedUsers: string[]
      emergencyContacts: {
        name: string
        phone: string
        relationship: string
      }[]
      safetyProtocols: string[]
    }
  }

  // Financeiro
  financial: {
    earnings: {
      total: number
      thisMonth: number
      lastMonth: number
      byPlatform: {
        luxuryEscort: number
        contentCreator: number
        spicyTube: number
      }
    }
    payouts: {
      method: string
      frequency: string
      minimum: number
      nextPayout: string
      bankDetails?: {
        bank: string
        agency: string
        account: string
        accountType: string
      }
      pixKey?: string
    }
    taxes: {
      taxId?: string
      businessRegistration?: string
      invoiceRequired: boolean
    }
  }
}

export interface ModelReview {
  id: string
  modelId: string
  clientId: string
  clientName: string
  platform: "luxuryEscort" | "contentCreator" | "spicyTube"
  serviceType: string
  rating: number
  title: string
  comment: string
  pros: string[]
  cons: string[]
  wouldRecommend: boolean
  isVerified: boolean
  date: string
  response?: {
    text: string
    date: string
  }
  helpful: number
  reported: boolean
}

export interface ChatMessage {
  id: string
  conversationId: string
  senderId: string
  receiverId: string
  content: string
  type: "text" | "image" | "video" | "audio" | "file" | "booking" | "payment"
  timestamp: string
  read: boolean
  delivered: boolean
  metadata?: {
    fileName?: string
    fileSize?: number
    duration?: number
    bookingId?: string
    paymentAmount?: number
  }
}

export interface Conversation {
  id: string
  participants: {
    id: string
    name: string
    avatar: string
    type: "model" | "client"
    isOnline: boolean
    lastSeen: string
  }[]
  lastMessage: ChatMessage
  unreadCount: number
  isPinned: boolean
  isMuted: boolean
  createdAt: string
  updatedAt: string
  platform: "luxuryEscort" | "contentCreator" | "spicyTube" | "general"
}

export interface BookingRequest {
  id: string
  modelId: string
  clientId: string
  platform: "luxuryEscort" | "contentCreator" | "spicyTube"
  type: "escort" | "content" | "live" | "custom"
  details: {
    service: string
    date: string
    duration: number
    location?: string
    specialRequests?: string
    budget: number
  }
  status: "pending" | "accepted" | "declined" | "completed" | "cancelled"
  paymentStatus: "pending" | "deposit_paid" | "paid" | "refunded"
  createdAt: string
  updatedAt: string
  messages: ChatMessage[]
}

export interface ModelNotification {
  id: string
  modelId: string
  type: "booking" | "message" | "review" | "payment" | "verification" | "system"
  title: string
  message: string
  data?: any
  read: boolean
  createdAt: string
  priority: "low" | "medium" | "high" | "urgent"
}
