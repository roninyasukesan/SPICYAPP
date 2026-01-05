"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Coins,
  Flame,
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Gift,
  Zap,
  Heart,
  Crown,
  Camera,
  Video,
  MessageCircle,
  CreditCard,
  Smartphone,
  Building2,
  Receipt,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  Plus,
  Minus,
  ArrowUpRight,
  Calendar,
  Download,
  Eye,
  EyeOff,
  Sparkles,
  Target,
  Award,
} from "lucide-react"
import type {
  SpicyCoinWallet,
  SpicyCoinTransaction,
  SpicyCoinPackage,
  WithdrawalRequest,
  PaymentMethod,
  CoinStats,
} from "@/types/spicy-coins"

// Mock data
const mockWallet: SpicyCoinWallet = {
  userId: "user123",
  balance: 2450,
  totalEarned: 15680,
  totalSpent: 12430,
  totalWithdrawn: 800,
  pendingWithdrawal: 0,
  lastUpdated: "2024-01-15T10:30:00Z",
}

const mockTransactions: SpicyCoinTransaction[] = [
  {
    id: "tx001",
    userId: "user123",
    type: "purchase",
    amount: 500,
    description: "Compra de pacote 500 SpicyCoins",
    status: "completed",
    date: "2024-01-15T09:15:00Z",
    paymentMethod: "PIX",
    reference: "PIX-001",
  },
  {
    id: "tx002",
    userId: "user123",
    type: "spend",
    amount: -50,
    description: "Gorjeta para @isabella_goddess",
    status: "completed",
    date: "2024-01-15T08:45:00Z",
    platform: "contentCreator",
  },
  {
    id: "tx003",
    userId: "user123",
    type: "spend",
    amount: -200,
    description: "Assinatura premium - Isabella Channel",
    status: "completed",
    date: "2024-01-14T20:30:00Z",
    platform: "spicyTube",
  },
  {
    id: "tx004",
    userId: "user123",
    type: "earn",
    amount: 25,
    description: "Bônus de fidelidade",
    status: "completed",
    date: "2024-01-14T15:20:00Z",
  },
  {
    id: "tx005",
    userId: "user123",
    type: "spend",
    amount: -800,
    description: "Serviço de acompanhante - 2h",
    status: "completed",
    date: "2024-01-13T19:00:00Z",
    platform: "luxuryEscort",
  },
]

const coinPackages: SpicyCoinPackage[] = [
  {
    id: "pack1",
    coins: 100,
    price: 10.0,
    title: "Starter Pack",
    description: "Perfeito para começar",
  },
  {
    id: "pack2",
    coins: 500,
    price: 45.0,
    originalPrice: 50.0,
    discount: 10,
    popular: true,
    title: "Popular Pack",
    description: "Melhor custo-benefício",
  },
  {
    id: "pack3",
    coins: 1000,
    price: 85.0,
    originalPrice: 100.0,
    bonus: 50,
    discount: 15,
    title: "Value Pack",
    description: "Máximo valor + bônus",
  },
  {
    id: "pack4",
    coins: 5000,
    price: 400.0,
    originalPrice: 500.0,
    bonus: 300,
    discount: 20,
    title: "VIP Pack",
    description: "Para usuários VIP",
  },
]

const paymentMethods: PaymentMethod[] = [
  {
    id: "pix",
    type: "pix",
    name: "PIX",
    icon: "smartphone",
    processingTime: "Instantâneo",
    enabled: true,
  },
  {
    id: "credit",
    type: "credit_card",
    name: "Cartão de Crédito",
    icon: "credit-card",
    processingTime: "1-2 minutos",
    fees: 3.5,
    enabled: true,
  },
  {
    id: "debit",
    type: "debit_card",
    name: "Cartão de Débito",
    icon: "credit-card",
    processingTime: "1-2 minutos",
    fees: 2.0,
    enabled: true,
  },
  {
    id: "boleto",
    type: "boleto",
    name: "Boleto Bancário",
    icon: "receipt",
    processingTime: "1-3 dias úteis",
    enabled: true,
  },
]

const mockWithdrawals: WithdrawalRequest[] = [
  {
    id: "wd001",
    userId: "user123",
    amount: 500,
    fee: 25,
    netAmount: 475,
    pixKey: "user@email.com",
    status: "completed",
    requestDate: "2024-01-10T14:30:00Z",
    processedDate: "2024-01-10T16:45:00Z",
  },
  {
    id: "wd002",
    userId: "user123",
    amount: 300,
    fee: 15,
    netAmount: 285,
    pixKey: "user@email.com",
    status: "pending",
    requestDate: "2024-01-14T10:15:00Z",
  },
]

const coinStats: CoinStats = {
  totalUsers: 15420,
  coinsInCirculation: 2450000,
  dailyTransactions: 1250,
  averageSpending: 150,
  topSpendingCategory: "Gorjetas",
  conversionRate: 0.1,
}

interface SpicyCoinsWalletProps {
  userType?: "client" | "model"
}

export function SpicyCoinsWallet({ userType = "client" }: SpicyCoinsWalletProps) {
  const [wallet, setWallet] = useState<SpicyCoinWallet>(mockWallet)
  const [transactions, setTransactions] = useState<SpicyCoinTransaction[]>(mockTransactions)
  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>(mockWithdrawals)
  const [selectedPackage, setSelectedPackage] = useState<SpicyCoinPackage | null>(null)
  const [selectedPayment, setSelectedPayment] = useState<string>("")
  const [withdrawAmount, setWithdrawAmount] = useState<string>("")
  const [pixKey, setPixKey] = useState<string>("")
  const [isBalanceVisible, setIsBalanceVisible] = useState(true)
  const [transactionFilter, setTransactionFilter] = useState<string>("all")
  const [isLoading, setIsLoading] = useState(false)
  const [showPurchaseDialog, setShowPurchaseDialog] = useState(false)
  const [showWithdrawDialog, setShowWithdrawDialog] = useState(false)

  const conversionRate = coinStats.conversionRate
  const balanceInReais = wallet.balance * conversionRate
  const isModel = userType === "model"

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "purchase":
        return <Plus className="h-4 w-4 text-green-500" />
      case "spend":
        return <Minus className="h-4 w-4 text-red-500" />
      case "earn":
        return <Gift className="h-4 w-4 text-blue-500" />
      case "withdrawal":
        return <ArrowUpRight className="h-4 w-4 text-purple-500" />
      case "bonus":
        return <Sparkles className="h-4 w-4 text-gold-500" />
      default:
        return <Coins className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />
      case "cancelled":
        return <XCircle className="h-4 w-4 text-gray-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />
    }
  }

  const getPaymentIcon = (method: string) => {
    switch (method) {
      case "pix":
        return <Smartphone className="h-4 w-4" />
      case "credit_card":
      case "debit_card":
        return <CreditCard className="h-4 w-4" />
      case "boleto":
        return <Receipt className="h-4 w-4" />
      case "bank_transfer":
        return <Building2 className="h-4 w-4" />
      default:
        return <Coins className="h-4 w-4" />
    }
  }

  const filteredTransactions = transactions.filter((tx) => {
    if (transactionFilter === "all") return true
    return tx.type === transactionFilter
  })

  const handlePurchase = async (packageId: string, paymentMethod: string) => {
    setIsLoading(true)
    // Simulate purchase process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const selectedPkg = coinPackages.find((pkg) => pkg.id === packageId)
    if (selectedPkg) {
      const newTransaction: SpicyCoinTransaction = {
        id: `tx${Date.now()}`,
        userId: wallet.userId,
        type: "purchase",
        amount: selectedPkg.coins + (selectedPkg.bonus || 0),
        description: `Compra de ${selectedPkg.title}`,
        status: "completed",
        date: new Date().toISOString(),
        paymentMethod: paymentMethod.toUpperCase(),
        reference: `${paymentMethod.toUpperCase()}-${Date.now()}`,
      }

      setTransactions([newTransaction, ...transactions])
      setWallet({
        ...wallet,
        balance: wallet.balance + selectedPkg.coins + (selectedPkg.bonus || 0),
        totalEarned: wallet.totalEarned + selectedPkg.coins + (selectedPkg.bonus || 0),
      })
    }

    setIsLoading(false)
    setShowPurchaseDialog(false)
    setSelectedPackage(null)
    setSelectedPayment("")
  }

  const handleWithdraw = async () => {
    if (!withdrawAmount || !pixKey) return

    setIsLoading(true)
    const amount = Number.parseInt(withdrawAmount)
    const fee = Math.max(amount * 0.05, 5) // 5% fee, minimum R$5
    const netAmount = amount - fee

    const newWithdrawal: WithdrawalRequest = {
      id: `wd${Date.now()}`,
      userId: wallet.userId,
      amount,
      fee,
      netAmount,
      pixKey,
      status: "pending",
      requestDate: new Date().toISOString(),
    }

    setWithdrawals([newWithdrawal, ...withdrawals])
    setWallet({
      ...wallet,
      balance: wallet.balance - amount,
      pendingWithdrawal: wallet.pendingWithdrawal + amount,
    })

    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    setShowWithdrawDialog(false)
    setWithdrawAmount("")
    setPixKey("")
  }

  return (
    <div className="min-h-screen bg-dark-950 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Coins className="h-10 w-10 text-gold-500" />
              <Flame className="h-5 w-5 text-red-500 absolute -top-1 -right-1" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">SpicyCoins Wallet</h1>
              <p className="text-gray-400">Sua carteira digital premium</p>
            </div>
          </div>
          <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30">
            <Crown className="h-3 w-3 mr-1" />
            {isModel ? "Modelo Verificada" : "Usuário Premium"}
          </Badge>
        </div>

        {/* Balance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-br from-gold-900/20 to-red-900/20 border-gold-500/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Coins className="h-6 w-6 text-gold-500" />
                  <span className="text-white font-semibold">Saldo Atual</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsBalanceVisible(!isBalanceVisible)}
                  className="text-gray-400 hover:text-white"
                >
                  {isBalanceVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </Button>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-white">
                  {isBalanceVisible ? `${wallet.balance.toLocaleString()} SC` : "••••"}
                </div>
                <div className="text-gold-400 text-sm">
                  {isBalanceVisible ? `≈ R$ ${balanceInReais.toFixed(2)}` : "≈ R$ ••••"}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-dark-800 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-6 w-6 text-green-500" />
                <span className="text-white font-semibold">Total Ganho</span>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-white">{wallet.totalEarned.toLocaleString()} SC</div>
                <div className="text-green-400 text-sm">≈ R$ {(wallet.totalEarned * conversionRate).toFixed(2)}</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-dark-800 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingDown className="h-6 w-6 text-red-500" />
                <span className="text-white font-semibold">Total Gasto</span>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-white">{wallet.totalSpent.toLocaleString()} SC</div>
                <div className="text-red-400 text-sm">≈ R$ {(wallet.totalSpent * conversionRate).toFixed(2)}</div>
              </div>
            </CardContent>
          </Card>

          {isModel && (
            <Card className="bg-dark-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <ArrowUpRight className="h-6 w-6 text-purple-500" />
                  <span className="text-white font-semibold">Total Sacado</span>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-white">{wallet.totalWithdrawn.toLocaleString()} SC</div>
                  <div className="text-purple-400 text-sm">
                    ≈ R$ {(wallet.totalWithdrawn * conversionRate).toFixed(2)}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 bg-dark-800 border-gray-700">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="buy">Comprar</TabsTrigger>
            <TabsTrigger value="history">Histórico</TabsTrigger>
            <TabsTrigger value="usage">Como Usar</TabsTrigger>
            {isModel && <TabsTrigger value="withdraw">Sacar</TabsTrigger>}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Quick Actions */}
              <Card className="bg-dark-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-yellow-500" />
                    Ações Rápidas
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button
                    className="w-full bg-gradient-to-r from-gold-600 to-red-600 hover:from-gold-700 hover:to-red-700"
                    onClick={() => setShowPurchaseDialog(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Comprar SpicyCoins
                  </Button>

                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="border-gray-600 bg-transparent text-gray-300">
                      <Heart className="h-4 w-4 mr-2" />
                      Gorjetas
                    </Button>
                    <Button variant="outline" className="border-gray-600 bg-transparent text-gray-300">
                      <Video className="h-4 w-4 mr-2" />
                      Lives
                    </Button>
                    <Button variant="outline" className="border-gray-600 bg-transparent text-gray-300">
                      <Camera className="h-4 w-4 mr-2" />
                      Vídeos
                    </Button>
                    <Button variant="outline" className="border-gray-600 bg-transparent text-gray-300">
                      <Crown className="h-4 w-4 mr-2" />
                      Premium
                    </Button>
                  </div>

                  {isModel && (
                    <Button
                      variant="outline"
                      className="w-full border-purple-600 text-purple-400 hover:bg-purple-600/10 bg-transparent"
                      onClick={() => setShowWithdrawDialog(true)}
                    >
                      <ArrowUpRight className="h-4 w-4 mr-2" />
                      Solicitar Saque
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* Recent Transactions */}
              <Card className="bg-dark-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-blue-500" />
                    Transações Recentes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {transactions.slice(0, 5).map((tx) => (
                      <div key={tx.id} className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
                        <div className="flex items-center gap-3">
                          {getTransactionIcon(tx.type)}
                          <div>
                            <div className="text-white text-sm font-medium">{tx.description}</div>
                            <div className="text-gray-400 text-xs">{new Date(tx.date).toLocaleDateString("pt-BR")}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`font-semibold ${tx.amount > 0 ? "text-green-400" : "text-red-400"}`}>
                            {tx.amount > 0 ? "+" : ""}
                            {tx.amount} SC
                          </div>
                          {getStatusIcon(tx.status)}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Buy Tab */}
          <TabsContent value="buy" className="space-y-6">
            <Card className="bg-dark-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <ShoppingCart className="h-5 w-5 mr-2 text-green-500" />
                  Pacotes de SpicyCoins
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {coinPackages.map((pkg) => (
                    <Card
                      key={pkg.id}
                      className={`bg-dark-700 border-gray-600 hover:border-gold-500/50 transition-all cursor-pointer ${
                        pkg.popular ? "ring-2 ring-gold-500/30" : ""
                      }`}
                      onClick={() => {
                        setSelectedPackage(pkg)
                        setShowPurchaseDialog(true)
                      }}
                    >
                      {pkg.popular && (
                        <div className="bg-gradient-to-r from-gold-600 to-red-600 text-white text-center py-2 text-sm font-bold">
                          MAIS POPULAR
                        </div>
                      )}

                      <CardContent className="p-6 text-center">
                        <div className="flex items-center justify-center gap-2 mb-4">
                          <Coins className="h-8 w-8 text-gold-500" />
                          <div>
                            <div className="text-2xl font-bold text-white">{pkg.coins.toLocaleString()}</div>
                            {pkg.bonus && <div className="text-green-400 text-sm">+{pkg.bonus} bônus</div>}
                          </div>
                        </div>

                        <h3 className="text-white font-semibold mb-2">{pkg.title}</h3>
                        <p className="text-gray-400 text-sm mb-4">{pkg.description}</p>

                        <div className="space-y-2">
                          {pkg.originalPrice && (
                            <div className="text-gray-500 line-through text-sm">R$ {pkg.originalPrice.toFixed(2)}</div>
                          )}
                          <div className="text-2xl font-bold text-white">R$ {pkg.price.toFixed(2)}</div>
                          {pkg.discount && (
                            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                              -{pkg.discount}% OFF
                            </Badge>
                          )}
                        </div>

                        <Button className="w-full mt-4 bg-gradient-to-r from-gold-600 to-red-600 hover:from-gold-700 hover:to-red-700">
                          Comprar Agora
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card className="bg-dark-800 border-gray-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white flex items-center">
                    <Calendar className="h-5 w-5 mr-2 text-blue-500" />
                    Histórico de Transações
                  </CardTitle>
                  <div className="flex items-center gap-3">
                    <Select value={transactionFilter} onValueChange={setTransactionFilter}>
                      <SelectTrigger className="w-40 bg-dark-700 border-gray-600">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-dark-700 border-gray-600">
                        <SelectItem value="all">Todas</SelectItem>
                        <SelectItem value="purchase">Compras</SelectItem>
                        <SelectItem value="spend">Gastos</SelectItem>
                        <SelectItem value="earn">Ganhos</SelectItem>
                        <SelectItem value="withdrawal">Saques</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm" className="border-gray-600 bg-transparent">
                      <Download className="h-4 w-4 mr-2" />
                      Exportar
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredTransactions.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-4 bg-dark-700 rounded-lg">
                      <div className="flex items-center gap-4">
                        {getTransactionIcon(tx.type)}
                        <div>
                          <div className="text-white font-medium">{tx.description}</div>
                          <div className="flex items-center gap-2 text-sm text-gray-400">
                            <span>{new Date(tx.date).toLocaleDateString("pt-BR")}</span>
                            <span>•</span>
                            <span>
                              {new Date(tx.date).toLocaleTimeString("pt-BR", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                            {tx.paymentMethod && (
                              <>
                                <span>•</span>
                                <span>{tx.paymentMethod}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className={`text-lg font-semibold ${tx.amount > 0 ? "text-green-400" : "text-red-400"}`}>
                            {tx.amount > 0 ? "+" : ""}
                            {tx.amount} SC
                          </div>
                          <div className="text-gray-400 text-sm">
                            ≈ R$ {Math.abs(tx.amount * conversionRate).toFixed(2)}
                          </div>
                        </div>
                        {getStatusIcon(tx.status)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Usage Tab */}
          <TabsContent value="usage" className="space-y-6">
            <Card className="bg-dark-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Target className="h-5 w-5 mr-2 text-purple-500" />
                  Como Usar Seus SpicyCoins
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-dark-700 rounded-lg">
                      <div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center">
                        <Heart className="h-6 w-6 text-pink-500" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Gorjetas</h4>
                        <p className="text-gray-400 text-sm">Demonstre apreço às suas criadoras favoritas</p>
                        <p className="text-pink-400 text-sm">A partir de 5 SC</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-dark-700 rounded-lg">
                      <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
                        <Video className="h-6 w-6 text-red-500" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Lives Exclusivas</h4>
                        <p className="text-gray-400 text-sm">Acesse transmissões ao vivo premium</p>
                        <p className="text-red-400 text-sm">10-50 SC por sessão</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-dark-700 rounded-lg">
                      <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                        <Camera className="h-6 w-6 text-purple-500" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Vídeos Premium</h4>
                        <p className="text-gray-400 text-sm">Compre conteúdo exclusivo de alta qualidade</p>
                        <p className="text-purple-400 text-sm">20-200 SC por vídeo</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-dark-700 rounded-lg">
                      <div className="w-12 h-12 bg-gold-500/20 rounded-full flex items-center justify-center">
                        <Crown className="h-6 w-6 text-gold-500" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Serviços VIP</h4>
                        <p className="text-gray-400 text-sm">Contrate acompanhantes de luxo verificadas</p>
                        <p className="text-gold-400 text-sm">500-5000 SC por serviço</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-dark-700 rounded-lg">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                        <MessageCircle className="h-6 w-6 text-blue-500" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Mensagens Premium</h4>
                        <p className="text-gray-400 text-sm">Envie mensagens especiais e mídias</p>
                        <p className="text-blue-400 text-sm">2-10 SC por mensagem</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-dark-700 rounded-lg">
                      <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                        <Sparkles className="h-6 w-6 text-green-500" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Conteúdo Personalizado</h4>
                        <p className="text-gray-400 text-sm">Solicite conteúdo feito especialmente para você</p>
                        <p className="text-green-400 text-sm">100-1000 SC por pedido</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-6 bg-gradient-to-r from-gold-900/20 to-red-900/20 border border-gold-500/30 rounded-lg">
                  <h4 className="text-white font-semibold mb-3 flex items-center">
                    <Award className="h-5 w-5 mr-2 text-gold-500" />
                    Vantagens Exclusivas
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <div className="flex items-center text-gray-300">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        Descontos especiais em pacotes
                      </div>
                      <div className="flex items-center text-gray-300">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        Acesso prioritário a novos recursos
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center text-gray-300">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        Bônus em compras recorrentes
                      </div>
                      <div className="flex items-center text-gray-300">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        Cashback em transações
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Withdraw Tab (Models only) */}
          {isModel && (
            <TabsContent value="withdraw" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-dark-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <ArrowUpRight className="h-5 w-5 mr-2 text-purple-500" />
                      Solicitar Saque
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Coins className="h-5 w-5 text-purple-400" />
                        <span className="text-white font-semibold">Saldo Disponível</span>
                      </div>
                      <div className="text-2xl font-bold text-white">{wallet.balance.toLocaleString()} SC</div>
                      <div className="text-purple-400 text-sm">≈ R$ {balanceInReais.toFixed(2)}</div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <Label htmlFor="withdraw-amount" className="text-white">
                          Valor para Saque (SpicyCoins)
                        </Label>
                        <Input
                          id="withdraw-amount"
                          type="number"
                          placeholder="Mínimo 100 SC"
                          value={withdrawAmount}
                          onChange={(e) => setWithdrawAmount(e.target.value)}
                          className="bg-dark-700 border-gray-600 text-white"
                          min="100"
                          max={wallet.balance}
                        />
                        {withdrawAmount && (
                          <div className="mt-2 text-sm space-y-1">
                            <div className="flex justify-between text-gray-400">
                              <span>Valor solicitado:</span>
                              <span>R$ {(Number.parseInt(withdrawAmount || "0") * conversionRate).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                              <span>Taxa de processamento (5%):</span>
                              <span>
                                -R${" "}
                                {Math.max(Number.parseInt(withdrawAmount || "0") * conversionRate * 0.05, 5).toFixed(2)}
                              </span>
                            </div>
                            <div className="flex justify-between text-white font-semibold border-t border-gray-600 pt-1">
                              <span>Valor líquido:</span>
                              <span>
                                R${" "}
                                {(
                                  Number.parseInt(withdrawAmount || "0") * conversionRate -
                                  Math.max(Number.parseInt(withdrawAmount || "0") * conversionRate * 0.05, 5)
                                ).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="pix-key" className="text-white">
                          Chave PIX
                        </Label>
                        <Input
                          id="pix-key"
                          type="text"
                          placeholder="email@exemplo.com ou CPF"
                          value={pixKey}
                          onChange={(e) => setPixKey(e.target.value)}
                          className="bg-dark-700 border-gray-600 text-white"
                        />
                      </div>

                      <Button
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                        onClick={handleWithdraw}
                        disabled={!withdrawAmount || !pixKey || Number.parseInt(withdrawAmount) < 100 || isLoading}
                      >
                        {isLoading ? (
                          <Clock className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4 mr-2" />
                        )}
                        {isLoading ? "Processando..." : "Solicitar Saque"}
                      </Button>
                    </div>

                    <div className="text-xs text-gray-400 space-y-1">
                      <p>• Valor mínimo para saque: 100 SpicyCoins</p>
                      <p>• Taxa de processamento: 5% (mínimo R$ 5,00)</p>
                      <p>• Prazo de processamento: 1-3 dias úteis</p>
                      <p>• Saques são processados via PIX</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-dark-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Clock className="h-5 w-5 mr-2 text-blue-500" />
                      Histórico de Saques
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {withdrawals.map((withdrawal) => (
                        <div key={withdrawal.id} className="p-4 bg-dark-700 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              {getStatusIcon(withdrawal.status)}
                              <span className="text-white font-medium">{withdrawal.amount.toLocaleString()} SC</span>
                            </div>
                            <div className="text-right">
                              <div className="text-white font-semibold">R$ {withdrawal.netAmount.toFixed(2)}</div>
                              <div className="text-gray-400 text-xs">Taxa: R$ {withdrawal.fee.toFixed(2)}</div>
                            </div>
                          </div>
                          <div className="text-sm text-gray-400">
                            <div>PIX: {withdrawal.pixKey}</div>
                            <div>Solicitado: {new Date(withdrawal.requestDate).toLocaleDateString("pt-BR")}</div>
                            {withdrawal.processedDate && (
                              <div>Processado: {new Date(withdrawal.processedDate).toLocaleDateString("pt-BR")}</div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          )}
        </Tabs>

        {/* Purchase Dialog */}
        <Dialog open={showPurchaseDialog} onOpenChange={setShowPurchaseDialog}>
          <DialogContent className="bg-dark-800 border-gray-700 text-white">
            <DialogHeader>
              <DialogTitle className="flex items-center">
                <ShoppingCart className="h-5 w-5 mr-2 text-green-500" />
                Comprar SpicyCoins
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                Escolha o método de pagamento para completar sua compra
              </DialogDescription>
            </DialogHeader>

            {selectedPackage && (
              <div className="space-y-6">
                <div className="p-4 bg-dark-700 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Coins className="h-8 w-8 text-gold-500" />
                      <div>
                        <div className="text-xl font-bold text-white">{selectedPackage.coins.toLocaleString()} SC</div>
                        {selectedPackage.bonus && (
                          <div className="text-green-400 text-sm">+{selectedPackage.bonus} bônus</div>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">R$ {selectedPackage.price.toFixed(2)}</div>
                      {selectedPackage.originalPrice && (
                        <div className="text-gray-500 line-through text-sm">
                          R$ {selectedPackage.originalPrice.toFixed(2)}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-white">Método de Pagamento</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {paymentMethods
                      .filter((method) => method.enabled)
                      .map((method) => (
                        <Button
                          key={method.id}
                          variant={selectedPayment === method.id ? "default" : "outline"}
                          className={`p-4 h-auto flex-col gap-2 ${
                            selectedPayment === method.id
                              ? "bg-gold-600 hover:bg-gold-700"
                              : "border-gray-600 bg-transparent hover:bg-dark-700"
                          }`}
                          onClick={() => setSelectedPayment(method.id)}
                        >
                          {getPaymentIcon(method.type)}
                          <div className="text-center">
                            <div className="font-semibold">{method.name}</div>
                            <div className="text-xs opacity-75">{method.processingTime}</div>
                            {method.fees && <div className="text-xs text-yellow-400">Taxa: {method.fees}%</div>}
                          </div>
                        </Button>
                      ))}
                  </div>
                </div>

                <Button
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                  onClick={() => handlePurchase(selectedPackage.id, selectedPayment)}
                  disabled={!selectedPayment || isLoading}
                >
                  {isLoading ? (
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <CheckCircle className="h-4 w-4 mr-2" />
                  )}
                  {isLoading ? "Processando..." : "Confirmar Compra"}
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
