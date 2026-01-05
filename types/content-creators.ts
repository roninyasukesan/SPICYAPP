export interface ContentCreator {
  id: string
  username: string
  displayName: string
  age: number
  location: {
    city: string
    state: string
    country: string
  }
  avatar: string
  coverImage: string
  bio: string
  categories: string[]
  tags: string[]
  verified: boolean
  premium: boolean
  rating: number
  followers: number
  likes: number
  posts: number
  videos: number
  photos: number
  liveStreams: number
  joinedDate: string
  lastActive: string
  subscription: {
    monthly: number
    yearly: number
    lifetime: number
  }
  tips: {
    enabled: boolean
    minimum: number
    suggested: number[]
  }
  customContent: {
    enabled: boolean
    basePrice: number
    deliveryTime: string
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
  content: {
    photos: number
    videos: number
    liveStreams: number
    stories: number
  }
  earnings: {
    total: number
    thisMonth: number
    lastMonth: number
  }
  socialMedia: {
    instagram?: string
    twitter?: string
    tiktok?: string
    youtube?: string
    onlyfans?: string
  }
  preferences: {
    contentTypes: string[]
    themes: string[]
    fetishes: string[]
    kinks: string[]
    limits: string[]
  }
  equipment: {
    camera: string
    lighting: string
    audio: string
    streaming: string
  }
  schedule: {
    timezone: string
    availability: {
      [key: string]: {
        start: string
        end: string
        available: boolean
      }
    }
  }
  analytics: {
    views: number
    engagement: number
    retention: number
    conversion: number
  }
  payouts: {
    method: string
    frequency: string
    minimum: number
    nextPayout: string
  }
  verification: {
    identity: boolean
    age: boolean
    address: boolean
    banking: boolean
  }
  safety: {
    blockedUsers: string[]
    reportedUsers: string[]
    moderationLevel: "strict" | "moderate" | "relaxed"
  }
}

export interface ContentCreatorFilters {
  categories?: string[]
  tags?: string[]
  location?: {
    city?: string
    state?: string
    country?: string
  }
  ageRange?: {
    min: number
    max: number
  }
  priceRange?: {
    min: number
    max: number
  }
  verified?: boolean
  premium?: boolean
  rating?: number
  followers?: {
    min: number
    max: number
  }
  contentTypes?: string[]
  availability?: string[]
  languages?: string[]
  bodyType?: string[]
  ethnicity?: string[]
  hairColor?: string[]
  eyeColor?: string[]
  liveNow?: boolean
  newCreators?: boolean
  trending?: boolean
  sortBy?: "rating" | "followers" | "price" | "recent" | "popular" | "trending"
  sortOrder?: "asc" | "desc"
}

export interface CreatorContent {
  id: string
  creatorId: string
  type: "photo" | "video" | "live" | "story" | "custom"
  title: string
  description: string
  thumbnail: string
  url?: string
  duration?: number
  price: number
  free: boolean
  premium: boolean
  tags: string[]
  categories: string[]
  likes: number
  views: number
  comments: number
  shares: number
  createdAt: string
  updatedAt: string
  status: "draft" | "published" | "archived" | "deleted"
  visibility: "public" | "subscribers" | "premium" | "custom"
  ageRestricted: boolean
  contentWarnings: string[]
}

export interface CreatorSubscription {
  id: string
  creatorId: string
  userId: string
  plan: "monthly" | "yearly" | "lifetime"
  price: number
  startDate: string
  endDate?: string
  status: "active" | "cancelled" | "expired" | "paused"
  autoRenew: boolean
  paymentMethod: string
  createdAt: string
  updatedAt: string
}
