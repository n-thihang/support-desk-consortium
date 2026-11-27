'use client'

import { createContext, useContext, useState, ReactNode, useMemo } from 'react'

interface MapContextType {
  selectedMarkerId: number | null
  setSelectedMarkerId: (id: number | null) => void
}

const MapContext = createContext<MapContextType | undefined>(undefined)

export const MapProvider = ({ children }: { children: ReactNode }) => {
  const [selectedMarkerId, setSelectedMarkerId] = useState<number | null>(null)

  const contextValue = useMemo(
    () => ({ selectedMarkerId, setSelectedMarkerId }),
    [selectedMarkerId]
  )

  return (
    <MapContext.Provider value={contextValue}>{children}</MapContext.Provider>
  )
}

export const useMapContext = () => {
  const context = useContext(MapContext)
  if (context === undefined) {
    throw new Error('useMapContext must be used within a MapProvider')
  }
  return context
}
