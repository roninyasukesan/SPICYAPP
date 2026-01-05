export interface SpicyCoinPackage {
  id: string
  coins: number
  price: number
  originalPrice?: number
  bonus?: number
  popular?: boolean
  title: string
  description?: string
  discount?: number
}

export interface SpicyCoinTransaction {
  id: string
  userId: string
  type: "purchase" | "spend" | "earn" | "withdrawal" | "bonus" | "refund"
  amount: number
  description: string
  status: "completed" | "pending" | "failed" | "cancelled"
  date: string
  paymentMethod?: string
  reference?: string
  platform?: "luxuryEscort" | "contentCreator" | "spicyTube" | "social"
  metadata?: Record<string, any>
}

export interface SpicyCoinWallet {
  userId: string
  balance: number
  totalEarned: number
  totalSpent: number
  totalWithdrawn: number
  pendingWithdrawal: number
  lastUpdated: string
}

export interface WithdrawalRequest {
  id: string
  userId: string
  amount: number
  fee: number
  netAmount: number
  pixKey?: string
  bankAccount?: {
    bank: string
    agency: string
    account: string
    accountType: "checking" | "savings"
    holderName: string
    holderDocument: string
  }
  status: "pending" | "processing" | "completed" | "failed" | "cancelled"
  requestDate: string
  processedDate?: string
  failureReason?: string
}

export interface SpicyCoinUsage {
  category: string
  icon: string
  title: string
  description: string
  color: string
  minAmount: number
  route: string
}

export interface PaymentMethod {
  id: string
  type: "pix" | "credit_card" | "debit_card" | "bank_transfer" | "boleto"
  name: string
  icon: string
  processingTime: string
  fees?: number
  minAmount?: number
  maxAmount?: number
  enabled: boolean
}

export interface CoinStats {
  totalUsers: number
  coinsInCirculation: number
  dailyTransactions: number
  averageSpending: number
  topSpendingCategory: string
  conversionRate: number // 1 SpicyCoin = R$ X
}

export interface UserCoinActivity {
  dailySpending: number[]
  weeklySpending: number[]
  monthlySpending: number[]
  topCategories: Array<{
    category: string
    amount: number
    percentage: number
  }>
  streakDays: number
  level: "bronze" | "silver" | "gold" | "platinum" | "diamond"
  nextLevelCoins: number
}
