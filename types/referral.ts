export interface ReferralProgram {
  id: string
  name: string
  description: string
  rewardType: "fixed" | "percentage"
  rewardValue: number
  currency: "SC" | "BRL"
  icon: string
  color: string
  isActive: boolean
  minimumPayout: number
  conversionRequirement?: string
}

export interface ReferralLink {
  id: string
  userId: string
  programId: string
  code: string
  url: string
  clicks: number
  conversions: number
  earnings: number
  isActive: boolean
  createdAt: Date
  lastUsed?: Date
}

export interface ReferralClick {
  id: string
  linkId: string
  referralCode: string
  ipAddress: string
  userAgent: string
  timestamp: string
  converted: boolean
  conversionDate?: string
  conversionValue?: number
}

export interface ReferralConversion {
  id: string
  referralLinkId: string
  referralCode: string
  referrerId: string
  referredUserId: string
  programId: string
  conversionType: "signup" | "purchase" | "subscription" | "verification"
  conversionValue: number
  rewardAmount: number
  status: "pending" | "approved" | "paid" | "cancelled"
  createdAt: string
  approvedAt?: string
  paidAt?: string
  metadata?: {
    purchaseId?: string
    subscriptionId?: string
    productType?: string
    originalAmount?: number
  }
}

export interface ReferralStats {
  totalClicks: number
  totalConversions: number
  totalEarnings: number
  conversionRate: number
  activeLinks: number
  monthlyStats: {
    month: string
    clicks: number
    conversions: number
    earnings: number
  }[]
}

export interface ReferralReward {
  id: string
  userId: string
  conversionId: string
  programId: string
  amount: number
  type: "coins" | "cash"
  status: "pending" | "approved" | "paid" | "cancelled"
  description: string
  createdAt: string
  processedAt?: string
  paymentMethod?: string
  transactionId?: string
}

export interface ReferralLevel {
  level: number
  name: string
  minReferrals: number
  bonusMultiplier: number
  benefits: string[]
  color: string
  icon: string
}

export interface UserReferralData {
  userId: string
  level: ReferralLevel
  totalReferrals: number
  totalEarnings: number
  availableBalance: number
  stats: ReferralStats
  links: ReferralLink[]
}

export interface SocialShareOption {
  platform: string
  name: string
  icon: string
  shareUrl: string
  color: string
  message: string
}
