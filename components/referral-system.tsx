"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Users,
  Crown,
  Star,
  Diamond,
  Copy,
  TrendingUp,
  ExternalLink,
  Plus,
  BarChart3,
  Gift,
  Target,
  Zap,
  Award,
  Medal,
  User,
} from "lucide-react"
import { referralPrograms, referralLevels, mockUserReferralData } from "@/data/referral"
import { toast } from "sonner"

const iconMap = {
  Users: Users,
  Crown: Crown,
  Star: Star,
  Diamond: Diamond,
  User: User,
  Award: Award,
  Medal: Medal,
}

export default function ReferralSystem() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [newLinkCode, setNewLinkCode] = useState("")
  const userData = mockUserReferralData

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success("Link copiado para a área de transferência!")
  }

  const shareLink = (url: string, platform: string) => {
    const text = `Conheça a SpicyModels - A melhor plataforma de entretenimento adulto! Cadastre-se grátis: ${url}`

    const shareUrls = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text)}`,
      telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      instagram: url, // Instagram doesn't support direct sharing, just copy link
    }

    if (platform === "instagram") {
      copyToClipboard(url)
      toast.info("Link copiado! Cole no seu Instagram")
    } else {
      window.open(shareUrls[platform as keyof typeof shareUrls], "_blank")
    }
  }

  const nextLevel = referralLevels.find((level) => level.level === userData.level.level + 1)
  const progressToNext = nextLevel ? (userData.totalReferrals / nextLevel.minReferrals) * 100 : 100

  const IconComponent = iconMap[userData.level.icon as keyof typeof iconMap] || Users

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Sistema <span className="gradient-text">Indique & Ganhe</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ganhe SpicyCoins indicando novos usuários para nossa plataforma
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8 bg-gray-800 border-gray-700">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-pink-600">
              <BarChart3 className="w-4 h-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="programs" className="data-[state=active]:bg-pink-600">
              <Gift className="w-4 h-4 mr-2" />
              Programas
            </TabsTrigger>
            <TabsTrigger value="links" className="data-[state=active]:bg-pink-600">
              <ExternalLink className="w-4 h-4 mr-2" />
              Meus Links
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-pink-600">
              <TrendingUp className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-8">
            {/* Level Progress */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-white">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${userData.level.color}`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  Nível {userData.level.name}
                  <Badge className={`bg-gradient-to-r ${userData.level.color} text-white`}>
                    {userData.level.bonusMultiplier}x Bônus
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {nextLevel && (
                  <div className="mb-6">
                    <div className="flex justify-between text-sm text-gray-400 mb-2">
                      <span>Progresso para {nextLevel.name}</span>
                      <span>
                        {userData.totalReferrals}/{nextLevel.minReferrals} indicações
                      </span>
                    </div>
                    <Progress value={progressToNext} className="h-3" />
                  </div>
                )}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{userData.totalReferrals}</div>
                    <div className="text-gray-400 text-sm">Total de Indicações</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">{userData.totalEarnings} SC</div>
                    <div className="text-gray-400 text-sm">Total Ganho</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gold-400">{userData.availableBalance} SC</div>
                    <div className="text-gray-400 text-sm">Disponível</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">{userData.stats.conversionRate.toFixed(1)}%</div>
                    <div className="text-gray-400 text-sm">Taxa Conversão</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border-blue-800/50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-300 text-sm">Cliques Este Mês</p>
                      <p className="text-3xl font-bold text-white">{userData.stats.totalClicks}</p>
                    </div>
                    <Target className="w-8 h-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 border-green-800/50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm">Conversões</p>
                      <p className="text-3xl font-bold text-white">{userData.stats.totalConversions}</p>
                    </div>
                    <Zap className="w-8 h-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-gold-900/30 to-yellow-900/30 border-gold-800/50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gold-300 text-sm">Links Ativos</p>
                      <p className="text-3xl font-bold text-white">{userData.stats.activeLinks}</p>
                    </div>
                    <ExternalLink className="w-8 h-8 text-gold-400" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Programs Tab */}
          <TabsContent value="programs" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {referralPrograms.map((program) => {
                const ProgramIconComponent = iconMap[program.icon as keyof typeof iconMap] || Users
                return (
                  <Card
                    key={program.id}
                    className="bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-colors"
                  >
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-white">
                        <div className={`p-3 rounded-xl bg-gradient-to-r ${program.color}`}>
                          <ProgramIconComponent className="w-6 h-6 text-white" />
                        </div>
                        {program.name}
                        {program.isActive && (
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Ativo</Badge>
                        )}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-300 mb-4">{program.description}</p>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <span className="text-2xl font-bold text-white">
                            {program.rewardType === "fixed"
                              ? `${program.rewardValue} ${program.currency}`
                              : `${program.rewardValue}%`}
                          </span>
                          <p className="text-gray-400 text-sm">Por conversão</p>
                        </div>
                        <div className="text-right">
                          <p className="text-gray-400 text-sm">Saque mínimo</p>
                          <span className="text-white font-semibold">{program.minimumPayout} SC</span>
                        </div>
                      </div>
                      {program.conversionRequirement && (
                        <p className="text-gray-400 text-sm mb-4">
                          <strong>Requisito:</strong> {program.conversionRequirement}
                        </p>
                      )}
                      <Button className={`w-full bg-gradient-to-r ${program.color} text-white`}>
                        Criar Link para Este Programa
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* Links Tab */}
          <TabsContent value="links" className="space-y-6">
            {/* Create New Link */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Criar Novo Link
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Input
                    placeholder="Digite um código personalizado (opcional)"
                    value={newLinkCode}
                    onChange={(e) => setNewLinkCode(e.target.value)}
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                  <Button className="bg-gradient-to-r from-pink-600 to-purple-600">Gerar Link</Button>
                </div>
              </CardContent>
            </Card>

            {/* Existing Links */}
            <div className="space-y-4">
              {userData.links.map((link) => {
                const program = referralPrograms.find((p) => p.id === link.programId)
                return (
                  <Card key={link.id} className="bg-gray-900/50 border-gray-800">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-white font-semibold">{program?.name}</h3>
                          <p className="text-gray-400 text-sm">Código: {link.code}</p>
                        </div>
                        <Badge
                          className={link.isActive ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}
                        >
                          {link.isActive ? "Ativo" : "Inativo"}
                        </Badge>
                      </div>

                      <div className="bg-gray-800 p-3 rounded-lg mb-4">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300 text-sm font-mono">{link.url}</span>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copyToClipboard(link.url)}
                            className="text-gray-400 hover:text-white"
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-lg font-bold text-blue-400">{link.clicks}</div>
                          <div className="text-gray-400 text-xs">Cliques</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-400">{link.conversions}</div>
                          <div className="text-gray-400 text-xs">Conversões</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-gold-400">{link.earnings} SC</div>
                          <div className="text-gray-400 text-xs">Ganhos</div>
                        </div>
                      </div>

                      {/* Share Buttons */}
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => shareLink(link.url, "whatsapp")}
                          className="flex-1 border-green-600 text-green-400 hover:bg-green-600 hover:text-white"
                        >
                          WhatsApp
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => shareLink(link.url, "telegram")}
                          className="flex-1 border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white"
                        >
                          Telegram
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => shareLink(link.url, "twitter")}
                          className="flex-1 border-sky-600 text-sky-400 hover:bg-sky-600 hover:text-white"
                        >
                          Twitter
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => shareLink(link.url, "instagram")}
                          className="flex-1 border-pink-600 text-pink-400 hover:bg-pink-600 hover:text-white"
                        >
                          Instagram
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Monthly Performance */}
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Performance Mensal</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {userData.stats.monthlyStats.map((stat, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                        <div>
                          <p className="text-white font-semibold">{stat.month}</p>
                          <p className="text-gray-400 text-sm">
                            {stat.clicks} cliques • {stat.conversions} conversões
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-green-400 font-bold">{stat.earnings} SC</p>
                          <p className="text-gray-400 text-sm">
                            {((stat.conversions / stat.clicks) * 100).toFixed(1)}% conv.
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Level Benefits */}
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Benefícios do Seu Nível</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {userData.level.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                        <span className="text-gray-300">{benefit}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-gradient-to-r from-pink-900/30 to-purple-900/30 rounded-lg border border-pink-800/30">
                    <p className="text-pink-300 font-semibold mb-2">Multiplicador Atual</p>
                    <p className="text-3xl font-bold text-white">{userData.level.bonusMultiplier}x</p>
                    <p className="text-gray-400 text-sm">Todos os seus ganhos são multiplicados por este valor</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
