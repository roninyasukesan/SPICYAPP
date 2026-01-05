"use client"

import { useState, useEffect } from "react"
import { MapPin, ChevronDown } from "lucide-react"
import { getStates, getCitiesByState, getNeighborhoodsByCity, type Location } from "@/data/locations"

interface LocationSelectorProps {
  value?: {
    state?: string
    city?: string
    neighborhood?: string
  }
  onChange: (location: {
    state?: string
    city?: string
    neighborhood?: string
  }) => void
  placeholder?: string
  showNeighborhoods?: boolean
  required?: boolean
}

export function LocationSelector({
  value = {},
  onChange,
  placeholder = "Selecione a localização",
  showNeighborhoods = true,
  required = false,
}: LocationSelectorProps) {
  const [states] = useState<Location[]>(getStates())
  const [cities, setCities] = useState<Location[]>([])
  const [neighborhoods, setNeighborhoods] = useState<Location[]>([])

  // Update cities when state changes
  useEffect(() => {
    if (value.state) {
      const stateCities = getCitiesByState(value.state)
      setCities(stateCities)

      // Clear city and neighborhood if state changed
      if (!stateCities.find((city) => city.id === value.city)) {
        onChange({
          state: value.state,
          city: undefined,
          neighborhood: undefined,
        })
      }
    } else {
      setCities([])
      setNeighborhoods([])
    }
  }, [value.state])

  // Update neighborhoods when city changes
  useEffect(() => {
    if (value.city) {
      const cityNeighborhoods = getNeighborhoodsByCity(value.city)
      setNeighborhoods(cityNeighborhoods)

      // Clear neighborhood if city changed
      if (!cityNeighborhoods.some((neighborhood) => neighborhood.id === value.neighborhood)) {
        onChange({
          ...value,
          neighborhood: undefined,
        })
      }
    } else {
      setNeighborhoods([])
    }
  }, [value.city])

  const handleStateChange = (stateId: string) => {
    onChange({
      state: stateId || undefined,
      city: undefined,
      neighborhood: undefined,
    })
  }

  const handleCityChange = (cityId: string) => {
    onChange({
      ...value,
      city: cityId || undefined,
      neighborhood: undefined,
    })
  }

  const handleNeighborhoodChange = (neighborhoodId: string) => {
    onChange({
      ...value,
      neighborhood: neighborhoodId || undefined,
    })
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300 flex items-center">
          <MapPin className="h-4 w-4 mr-2 text-primary-500" />
          Estado
        </label>
        <div className="relative">
          <select
            className="w-full p-3 bg-dark-700 border border-gray-600 rounded-lg text-white focus:border-primary-500 focus:outline-none appearance-none pr-10"
            value={value.state || ""}
            onChange={(e) => handleStateChange(e.target.value)}
            required={required}
          >
            <option value="">Selecione o estado</option>
            {states.map((state) => (
              <option key={state.id} value={state.id}>
                {state.name}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {value.state && cities.length > 0 && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">Cidade</label>
          <div className="relative">
            <select
              className="w-full p-3 bg-dark-700 border border-gray-600 rounded-lg text-white focus:border-primary-500 focus:outline-none appearance-none pr-10"
              value={value.city || ""}
              onChange={(e) => handleCityChange(e.target.value)}
              required={required}
            >
              <option value="">Selecione a cidade</option>
              {cities.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
      )}

      {showNeighborhoods && value.city && neighborhoods.length > 0 && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">Bairro</label>
          <div className="relative">
            <select
              className="w-full p-3 bg-dark-700 border border-gray-600 rounded-lg text-white focus:border-primary-500 focus:outline-none appearance-none pr-10"
              value={value.neighborhood || ""}
              onChange={(e) => handleNeighborhoodChange(e.target.value)}
            >
              <option value="">Selecione o bairro (opcional)</option>
              {neighborhoods.map((neighborhood) => (
                <option key={neighborhood.id} value={neighborhood.id}>
                  {neighborhood.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
      )}
    </div>
  )
}
