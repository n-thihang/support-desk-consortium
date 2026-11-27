'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import NextButton from '@/app/da-nang/_components/next-button/next-button'

interface FixedButtonDownProps {
  onClick?: () => void
  visible?: boolean
}

function FixedButtonDown({ onClick, visible = true }: FixedButtonDownProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !visible) return null

  const handleClick = () => {
    if (onClick) {
      onClick()
    }
  }

  const buttonElement = (
    <button
      type='button'
      title='Scroll down'
      className='down-button cursor-pointer fixed bottom-4 right-4 xl:bottom-10 xl:right-16 z-999999'
      onClick={handleClick}
      data-clickable='true'
    >
      <NextButton />
    </button>
  )

  return createPortal(buttonElement, document.body)
}

export default FixedButtonDown
