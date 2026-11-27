'use client'

import NextButton from '@/app/da-nang/_components/next-button/next-button'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

const SCROLL_THRESHOLD = 300
const END_OFFSET = 200 // Distance from bottom to show button

interface ScrollToTopButtonProps {
  customClass?: string
  onClick?: () => void
  showAtEnd?: boolean
}

function ScrollToTopButton({
  customClass = '',
  onClick,
  showAtEnd = false,
}: ScrollToTopButtonProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (showAtEnd) {
        const windowHeight = window.innerHeight
        const documentHeight = document.documentElement.scrollHeight
        const scrollTop = window.scrollY
        const distanceFromBottom = documentHeight - (scrollTop + windowHeight)

        const shouldShow = distanceFromBottom <= END_OFFSET
        setIsVisible(prevVisible =>
          prevVisible !== shouldShow ? shouldShow : prevVisible
        )
      } else {
        const shouldShow = window.scrollY > SCROLL_THRESHOLD
        setIsVisible(prevVisible =>
          prevVisible !== shouldShow ? shouldShow : prevVisible
        )
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Check initial state

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [showAtEnd])

  function handleClick() {
    if (onClick) {
      onClick()
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    }
  }

  if (!isMounted) return null

  return createPortal(
    <button
      onClick={handleClick}
      style={{
        position: 'fixed',
        zIndex: 99999,
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? 'auto' : 'none',
        cursor: 'pointer',
        visibility: isVisible ? 'visible' : 'hidden',
      }}
      className={`xl:bottom-10 xl:right-16 right-4 bottom-4 transition-all duration-300 ease-in-out scroll-to-top-button bg-white hover:bg-app-red rounded-full flex items-center justify-center group shadow-lg ${customClass}`}
      aria-label='Scroll to top'
      aria-hidden={!isVisible}
    >
      <NextButton customClass='scale-y-[-1]' />
    </button>,
    document.body
  )
}

export default ScrollToTopButton
