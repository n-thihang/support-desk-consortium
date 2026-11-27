'use client'

import React, { createContext, useContext, ReactNode } from 'react'

interface ScrollContextType {
  scrollDown?: () => void
}

const ScrollContext = createContext<ScrollContextType>({})

export const useScroll = () => {
  const context = useContext(ScrollContext)
  return context
}

interface ScrollProviderProps {
  children: ReactNode
  scrollDown?: () => void
}

export const ScrollProvider = ({
  children,
  scrollDown,
}: ScrollProviderProps) => {
  const value: ScrollContextType = scrollDown ? { scrollDown } : {}

  return (
    <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>
  )
}
