"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Video, Settings, Users, DollarSign, Eye, Mic, Camera, Zap, Crown, Lock, Globe } from "lucide-react"

export function GoLiveInterface() {
  const [isLive, setIsLive] = useState(false)
  const [streamType, setStreamType] = useState<"public" | "private">("public")
  const [price, setPrice] = useState("5.00")

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Video className="h-12 w-12 text-red-500 mr-4" />
            <h1 className="text-4xl font-bold text-white">Transmissão ao Vivo</h1>
          </div>
          <p className="text-gray-400 text-lg">Configure sua transmissão e conecte-se com sua audiência</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Preview */}
          <div className="lg:col-span-2">
            <Card className="bg-dark-800/50 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-white">Preview da Transmissão</h3>
                  <div className="flex items-center space-x-2">
                    {isLive && (
                      <Badge className="bg-red-500 text-white animate-pulse">
                        <Eye className="h-3 w-3 mr-1" />
                        AO VIVO
                      </Badge>
                    )}
                    <Badge className="bg-blue-600 text-white">HD 1080p</Badge>
                  </div>
                </div>

                {/* Camera Preview */}
                <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden mb-6">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Camera className="h-16 w-16 text-gray-500 mx-auto mb-4" />
                      <p className="text-gray-400">Câmera não detectada</p>
                      <Button className="mt-4 bg-primary-600 hover:bg-primary-700">
                        <Camera className="h-4 w-4 mr-2" />
                        Ativar Câmera
                      </Button>
                    </div>
                  </div>

                  {/* Stream Controls */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="outline" className="border-gray-600 text-white bg-black/50">
                        <Mic className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="border-gray-600 text-white bg-black/50">
                        <Camera className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="border-gray-600 text-white bg-black/50">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Badge className="bg-black/60 text-white">
                        <Users className="h-3 w-3 mr-1" />0 assistindo
                      </Badge>
                      {streamType === "private" && (
                        <Badge className="bg-gold-500 text-black">
                          <Crown className="h-3 w-3 mr-1" />
                          VIP
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                {/* Stream Info */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-white font-semibold mb-2">Título da Transmissão</label>
                    <input
                      type="text"
                      placeholder="Digite o título da sua transmissão..."
                      className="w-full px-4 py-3 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">Descrição</label>
                    <textarea
                      placeholder="Descreva sua transmissão..."
                      rows={3}
                      className="w-full px-4 py-3 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">Tags</label>
                    <input
                      type="text"
                      placeholder="Adicione tags separadas por vírgula..."
                      className="w-full px-4 py-3 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Settings */}
          <div className="space-y-6">
            {/* Stream Type */}
            <Card className="bg-dark-800/50 border-gray-700">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-white mb-4">Tipo de Transmissão</h3>

                <div className="space-y-3">
                  <div
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                      streamType === "public"
                        ? "border-primary-500 bg-primary-500/10"
                        : "border-gray-600 hover:border-gray-500"
                    }`}
                    onClick={() => setStreamType("public")}
                  >
                    <div className="flex items-center space-x-3">
                      <Globe className="h-5 w-5 text-primary-500" />
                      <div>
                        <div className="text-white font-semibold">Pública</div>
                        <div className="text-gray-400 text-sm">Qualquer pessoa pode assistir</div>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                      streamType === "private"
                        ? "border-gold-500 bg-gold-500/10"
                        : "border-gray-600 hover:border-gray-500"
                    }`}
                    onClick={() => setStreamType("private")}
                  >
                    <div className="flex items-center space-x-3">
                      <Lock className="h-5 w-5 text-gold-500" />
                      <div>
                        <div className="text-white font-semibold">Privada VIP</div>
                        <div className="text-gray-400 text-sm">Apenas usuários pagantes</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pricing */}
            {streamType === "private" && (
              <Card className="bg-dark-800/50 border-gray-700">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Preços</h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-white font-semibold mb-2">Preço por Minuto</label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                          type="number"
                          value={price}
                          onChange={(e) => setPrice(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-dark-700 border border-gray-600 rounded-lg text-white focus:border-primary-500 focus:outline-none"
                          step="0.50"
                          min="1.00"
                        />
                      </div>
                      <p className="text-gray-400 text-sm mt-2">
                        Você receberá 70% do valor (R$ {(Number.parseFloat(price) * 0.7).toFixed(2)}/min)
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Stream Settings */}
            <Card className="bg-dark-800/50 border-gray-700">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-white mb-4">Configurações</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-white font-semibold mb-2">Qualidade</label>
                    <select className="w-full px-4 py-3 bg-dark-700 border border-gray-600 rounded-lg text-white focus:border-primary-500 focus:outline-none">
                      <option value="1080p">HD 1080p</option>
                      <option value="720p">HD 720p</option>
                      <option value="480p">SD 480p</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">Bitrate</label>
                    <select className="w-full px-4 py-3 bg-dark-700 border border-gray-600 rounded-lg text-white focus:border-primary-500 focus:outline-none">
                      <option value="6000">6000 kbps (Recomendado)</option>
                      <option value="4500">4500 kbps</option>
                      <option value="3000">3000 kbps</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">Categoria</label>
                    <select className="w-full px-4 py-3 bg-dark-700 border border-gray-600 rounded-lg text-white focus:border-primary-500 focus:outline-none">
                      <option value="solo">Solo</option>
                      <option value="casal">Casal</option>
                      <option value="fetiche">Fetiche</option>
                      <option value="conversa">Conversa</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stream Key */}
            <Card className="bg-dark-800/50 border-gray-700">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-white mb-4">Chave de Transmissão</h3>

                <div className="space-y-3">
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Server URL</label>
                    <div className="px-3 py-2 bg-dark-700 border border-gray-600 rounded text-gray-300 text-sm font-mono">
                      rtmp://live.spicytube.com/live
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Stream Key</label>
                    <div className="px-3 py-2 bg-dark-700 border border-gray-600 rounded text-gray-300 text-sm font-mono">
                      sk_live_abc123def456ghi789
                    </div>
                  </div>

                  <p className="text-gray-400 text-xs">
                    Use essas configurações no seu software de streaming (OBS, XSplit, etc.)
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Go Live Button */}
            <Card className="bg-gradient-to-r from-red-600/20 to-primary-600/20 border-red-500/50">
              <CardContent className="p-6 text-center">
                <Button
                  size="lg"
                  className={`w-full font-semibold text-lg py-4 h-auto ${
                    isLive ? "bg-red-600 hover:bg-red-700" : "bg-red-600 hover:bg-red-700"
                  }`}
                  onClick={() => setIsLive(!isLive)}
                >
                  <Zap className="h-6 w-6 mr-3" />
                  {isLive ? "Parar Transmissão" : "Iniciar Transmissão"}
                </Button>

                {!isLive && (
                  <p className="text-gray-400 text-sm mt-3">
                    Certifique-se de que sua câmera e microfone estão funcionando
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
