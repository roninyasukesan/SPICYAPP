"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Upload, Video, ImageIcon, DollarSign, Tag, FileText, Crown, AlertTriangle } from "lucide-react"
import { videoCategories } from "@/data/videos"
import type { VideoUpload } from "@/types/videos"

export function VideoUploadForm() {
  const [uploadData, setUploadData] = useState<VideoUpload>({
    title: "",
    description: "",
    category: "",
    tags: [],
    isPremium: false,
    price: undefined,
    thumbnail: null,
    video: null,
    ageRating: "18+",
  })

  const [currentTag, setCurrentTag] = useState("")
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)

  const handleAddTag = () => {
    if (currentTag.trim() && !uploadData.tags.includes(currentTag.trim())) {
      setUploadData({
        ...uploadData,
        tags: [...uploadData.tags, currentTag.trim()],
      })
      setCurrentTag("")
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setUploadData({
      ...uploadData,
      tags: uploadData.tags.filter((tag) => tag !== tagToRemove),
    })
  }

  const handleFileUpload = (file: File, type: "video" | "thumbnail") => {
    setUploadData({
      ...uploadData,
      [type]: file,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsUploading(true)

    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      setUploadProgress(i)
      await new Promise((resolve) => setTimeout(resolve, 200))
    }

    setIsUploading(false)
    alert("Vídeo enviado com sucesso! Aguarde a aprovação da moderação.")

    // Reset form
    setUploadData({
      title: "",
      description: "",
      category: "",
      tags: [],
      isPremium: false,
      price: undefined,
      thumbnail: null,
      video: null,
      ageRating: "18+",
    })
    setUploadProgress(0)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="font-playfair text-4xl font-bold mb-4 gradient-text">Upload de Vídeo</h1>
          <p className="text-gray-400 text-lg">Compartilhe seu conteúdo premium com nossa comunidade</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Video Upload */}
          <Card className="bg-dark-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Video className="h-5 w-5 mr-2 text-primary-500" />
                Arquivo de Vídeo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center">
                {uploadData.video ? (
                  <div className="space-y-4">
                    <Video className="h-12 w-12 text-green-500 mx-auto" />
                    <div>
                      <p className="text-white font-semibold">{uploadData.video.name}</p>
                      <p className="text-gray-400 text-sm">{(uploadData.video.size / (1024 * 1024)).toFixed(2)} MB</p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setUploadData({ ...uploadData, video: null })}
                      className="border-gray-600 text-gray-300"
                    >
                      Remover
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="h-12 w-12 text-gray-500 mx-auto" />
                    <div>
                      <p className="text-white font-semibold">Clique para fazer upload do vídeo</p>
                      <p className="text-gray-400 text-sm">MP4, MOV, AVI até 2GB</p>
                    </div>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) handleFileUpload(file, "video")
                      }}
                      className="hidden"
                      id="video-upload"
                    />
                    <Button
                      type="button"
                      onClick={() => document.getElementById("video-upload")?.click()}
                      className="bg-primary-600 hover:bg-primary-700"
                    >
                      Selecionar Vídeo
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Thumbnail Upload */}
          <Card className="bg-dark-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <ImageIcon className="h-5 w-5 mr-2 text-primary-500" />
                Thumbnail
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center">
                {uploadData.thumbnail ? (
                  <div className="space-y-4">
                    <ImageIcon className="h-8 w-8 text-green-500 mx-auto" />
                    <div>
                      <p className="text-white font-semibold">{uploadData.thumbnail.name}</p>
                      <p className="text-gray-400 text-sm">{(uploadData.thumbnail.size / 1024).toFixed(2)} KB</p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setUploadData({ ...uploadData, thumbnail: null })}
                      className="border-gray-600 text-gray-300"
                    >
                      Remover
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <ImageIcon className="h-8 w-8 text-gray-500 mx-auto" />
                    <div>
                      <p className="text-white">Imagem de capa do vídeo</p>
                      <p className="text-gray-400 text-sm">JPG, PNG até 5MB</p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) handleFileUpload(file, "thumbnail")
                      }}
                      className="hidden"
                      id="thumbnail-upload"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById("thumbnail-upload")?.click()}
                      className="border-gray-600 text-gray-300"
                    >
                      Selecionar Imagem
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Video Details */}
          <Card className="bg-dark-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <FileText className="h-5 w-5 mr-2 text-primary-500" />
                Detalhes do Vídeo
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Título *</label>
                <input
                  type="text"
                  required
                  className="w-full p-3 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none"
                  placeholder="Digite o título do vídeo..."
                  value={uploadData.title}
                  onChange={(e) => setUploadData({ ...uploadData, title: e.target.value })}
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Descrição *</label>
                <textarea
                  required
                  rows={4}
                  className="w-full p-3 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none resize-none"
                  placeholder="Descreva seu vídeo..."
                  value={uploadData.description}
                  onChange={(e) => setUploadData({ ...uploadData, description: e.target.value })}
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Categoria *</label>
                <select
                  required
                  className="w-full p-3 bg-dark-700 border border-gray-600 rounded-lg text-white focus:border-primary-500 focus:outline-none"
                  value={uploadData.category}
                  onChange={(e) => setUploadData({ ...uploadData, category: e.target.value })}
                >
                  <option value="">Selecione uma categoria</option>
                  {videoCategories
                    .filter((cat) => cat.id !== "all")
                    .map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.icon} {category.name}
                      </option>
                    ))}
                </select>
              </div>

              {/* Age Rating */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Classificação Etária *</label>
                <select
                  required
                  className="w-full p-3 bg-dark-700 border border-gray-600 rounded-lg text-white focus:border-primary-500 focus:outline-none"
                  value={uploadData.ageRating}
                  onChange={(e) => setUploadData({ ...uploadData, ageRating: e.target.value as "18+" | "21+" })}
                >
                  <option value="18+">18+ (Conteúdo Adulto)</option>
                  <option value="21+">21+ (Conteúdo Explícito)</option>
                </select>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Tags</label>
                <div className="flex space-x-2 mb-3">
                  <input
                    type="text"
                    className="flex-1 p-3 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none"
                    placeholder="Adicionar tag..."
                    value={currentTag}
                    onChange={(e) => setCurrentTag(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), handleAddTag())}
                  />
                  <Button
                    type="button"
                    onClick={handleAddTag}
                    disabled={!currentTag.trim()}
                    className="bg-primary-600 hover:bg-primary-700"
                  >
                    <Tag className="h-4 w-4 mr-2" />
                    Adicionar
                  </Button>
                </div>

                {uploadData.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {uploadData.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="border-gray-600 text-gray-300 cursor-pointer hover:bg-red-600/20"
                        onClick={() => handleRemoveTag(tag)}
                      >
                        #{tag} ×
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Premium Settings */}
          <Card className="bg-dark-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Crown className="h-5 w-5 mr-2 text-gold-500" />
                Configurações Premium
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Premium Toggle */}
              <div className="flex items-center justify-between p-4 bg-dark-700/50 rounded-lg">
                <div>
                  <h3 className="text-white font-semibold mb-1">Conteúdo Premium</h3>
                  <p className="text-gray-400 text-sm">Torne este vídeo pago para aumentar seus ganhos</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={uploadData.isPremium}
                    onChange={(e) =>
                      setUploadData({
                        ...uploadData,
                        isPremium: e.target.checked,
                        price: e.target.checked ? 9.99 : undefined,
                      })
                    }
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gold-600"></div>
                </label>
              </div>

              {/* Price */}
              {uploadData.isPremium && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <DollarSign className="h-4 w-4 inline mr-1" />
                    Preço (R$) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    required={uploadData.isPremium}
                    className="w-full p-3 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none"
                    placeholder="9.99"
                    value={uploadData.price || ""}
                    onChange={(e) =>
                      setUploadData({
                        ...uploadData,
                        price: Number.parseFloat(e.target.value) || undefined,
                      })
                    }
                  />
                  <p className="text-gray-400 text-sm mt-2">Preço sugerido: R$ 9,99 - R$ 49,99 para conteúdo premium</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Terms and Warnings */}
          <Card className="bg-red-900/20 border-red-500/50">
            <CardContent className="p-6">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                <div className="space-y-4">
                  <h3 className="text-red-400 font-semibold">Termos e Condições</h3>

                  <div className="space-y-3 text-sm text-gray-300">
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" required className="rounded border-gray-600 bg-dark-700" />
                      <span>
                        Confirmo que tenho mais de 18 anos e sou o proprietário de todos os direitos do conteúdo
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input type="checkbox" required className="rounded border-gray-600 bg-dark-700" />
                      <span>
                        Aceito os{" "}
                        <a href="/termos" className="text-primary-500 hover:underline">
                          Termos de Uso
                        </a>{" "}
                        e{" "}
                        <a href="/privacidade" className="text-primary-500 hover:underline">
                          Política de Privacidade
                        </a>
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input type="checkbox" required className="rounded border-gray-600 bg-dark-700" />
                      <span>Entendo que o conteúdo passará por moderação antes de ser publicado</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input type="checkbox" required className="rounded border-gray-600 bg-dark-700" />
                      <span>Autorizo o uso das minhas imagens e vídeos na plataforma</span>
                    </div>
                  </div>

                  <div className="bg-yellow-900/20 border border-yellow-500/50 rounded-lg p-4 mt-4">
                    <p className="text-yellow-400 text-sm">
                      <strong>Importante:</strong> Todo conteúdo é analisado por nossa equipe de moderação. Vídeos que
                      violem nossas diretrizes serão removidos e podem resultar em suspensão da conta.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upload Progress */}
          {isUploading && (
            <Card className="bg-dark-800/50 border-gray-700">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <div className="text-white font-semibold">Enviando vídeo...</div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                  <div className="text-gray-400 text-sm">{uploadProgress}% concluído</div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Submit Button */}
          <div className="text-center">
            <Button
              type="submit"
              size="lg"
              disabled={isUploading || !uploadData.video || !uploadData.title || !uploadData.description}
              className="bg-primary-600 hover:bg-primary-700 px-12 py-3"
            >
              {isUploading ? (
                <>
                  <Upload className="h-5 w-5 mr-2 animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  <Upload className="h-5 w-5 mr-2" />
                  Publicar Vídeo
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
