"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { DollarSign, Filter } from "lucide-react"
import { LocationSelector } from "@/components/location-selector"

export function SearchSection() {
  const [filters, setFilters] = useState({
    location: {},
    category: "",
    priceRange: "",
  })

  return (
    <section className="py-16 bg-dark-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold mb-4 gradient-text">Encontre Sua Companhia Ideal</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Use nossos filtros avançados para encontrar exatamente o que procura
          </p>
        </div>

        <Card className="max-w-4xl mx-auto bg-dark-800/50 border-gray-700">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Location Filter */}
              <div className="space-y-2">
                <LocationSelector
                  value={filters.location}
                  onChange={(location) => setFilters({ ...filters, location })}
                  showNeighborhoods={false}
                  placeholder="Localização"
                />
              </div>

              {/* Category Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 flex items-center">
                  <Filter className="h-4 w-4 mr-2 text-primary-500" />
                  Categoria
                </label>
                <select
                  className="w-full p-3 bg-dark-700 border border-gray-600 rounded-lg text-white focus:border-primary-500 focus:outline-none"
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                >
                  <option value="">Todas</option>
                  <option value="premium">Premium</option>
                  <option value="vip">VIP</option>
                  <option value="internacional">Internacional</option>
                </select>
              </div>

              {/* Price Range */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 flex items-center">
                  <DollarSign className="h-4 w-4 mr-2 text-primary-500" />
                  Faixa de Valor
                </label>
                <select
                  className="w-full p-3 bg-dark-700 border border-gray-600 rounded-lg text-white focus:border-primary-500 focus:outline-none"
                  value={filters.priceRange}
                  onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                >
                  <option value="">Qualquer valor</option>
                  <option value="100-300">R$ 100 - R$ 300</option>
                  <option value="300-500">R$ 300 - R$ 500</option>
                  <option value="500+">R$ 500+</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
