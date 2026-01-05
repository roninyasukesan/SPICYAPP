"use client"

import * as React from "react"
import { Search, MapPin, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function SearchFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [q, setQ] = React.useState(searchParams.get("q") ?? "")
  const [city, setCity] = React.useState<string | undefined>(searchParams.get("city") ?? undefined)
  const [cat, setCat] = React.useState<string | undefined>(searchParams.get("cat") ?? undefined)

  const handleApply = () => {
    const params = new URLSearchParams()
    if (q.trim()) params.set("q", q.trim())
    if (city) params.set("city", city)
    if (cat) params.set("cat", cat)
    const url = params.toString() ? `${pathname}?${params.toString()}` : pathname
    router.push(url)
  }

  return (
    <div className="container mx-auto px-4 -mt-8 relative z-20 mb-12">
      <div className="bg-dark-800/80 backdrop-blur-md border border-gray-700 rounded-xl p-6 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input 
              placeholder="Buscar por nome..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="pl-10 bg-dark-900 border-gray-700 text-white placeholder:text-gray-500"
            />
          </div>
          
          <Select value={city} onValueChange={(v) => setCity(v)}>
            <SelectTrigger className="bg-dark-900 border-gray-700 text-white">
              <div className="flex items-center">
                <MapPin className="mr-2 h-4 w-4 text-gray-400" />
                <SelectValue placeholder="Selecione a Cidade" />
              </div>
            </SelectTrigger>
            <SelectContent className="bg-dark-900 border-gray-700 text-white">
              <SelectItem value="sp">São Paulo, SP</SelectItem>
              <SelectItem value="rj">Rio de Janeiro, RJ</SelectItem>
              <SelectItem value="mg">Belo Horizonte, MG</SelectItem>
              <SelectItem value="df">Brasília, DF</SelectItem>
            </SelectContent>
          </Select>

          <Select value={cat} onValueChange={(v) => setCat(v)}>
            <SelectTrigger className="bg-dark-900 border-gray-700 text-white">
              <div className="flex items-center">
                <Filter className="mr-2 h-4 w-4 text-gray-400" />
                <SelectValue placeholder="Categoria" />
              </div>
            </SelectTrigger>
            <SelectContent className="bg-dark-900 border-gray-700 text-white">
              <SelectItem value="escort">Acompanhantes</SelectItem>
              <SelectItem value="model">Modelos</SelectItem>
              <SelectItem value="creator">Criadoras de Conteúdo</SelectItem>
            </SelectContent>
          </Select>

          <Button onClick={handleApply} className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white font-semibold">
            Buscar
          </Button>
        </div>
      </div>
    </div>
  )
}
