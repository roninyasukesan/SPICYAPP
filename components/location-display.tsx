import { MapPin } from "lucide-react"
import { getFullLocationPath } from "@/data/locations"

interface LocationDisplayProps {
  locationId?: string
  className?: string
  showIcon?: boolean
}

export function LocationDisplay({ locationId, className = "", showIcon = true }: LocationDisplayProps) {
  if (!locationId) return null

  const locationPath = getFullLocationPath(locationId)

  return (
    <div className={`flex items-center text-gray-400 ${className}`}>
      {showIcon && <MapPin className="h-4 w-4 mr-1" />}
      <span className="text-sm">{locationPath}</span>
    </div>
  )
}
