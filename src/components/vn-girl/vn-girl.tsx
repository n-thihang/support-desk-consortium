'use client'

import Image from 'next/image'
import NavigationButton from '../navigation-button/navigation-button'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

const VnGirl = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    let lastScrollTop = window.scrollY

    const handleScroll = () => {
      const scrollTop = window.scrollY
      const windowHeight = window.innerHeight
      const viewportBottom = scrollTop + windowHeight
      const isScrollingUp = scrollTop < lastScrollTop

      // 1. Check IntroSection bottom position
      let shouldShow = false
      const introSection = document.getElementById('intro-section')
      if (introSection) {
        const introRect = introSection.getBoundingClientRect()
        const introBottom = introRect.bottom + scrollTop

        if (scrollTop >= introBottom - 100) {
          shouldShow = true
        } else if (scrollTop < introBottom - 400) {
          shouldShow = false
        } else {
          // In the zone between -400 and -100:
          // Show when scrolling down, hide when scrolling up
          shouldShow = !isScrollingUp
        }
      } else {
        // Default fallback if intro section is missing
        shouldShow = scrollTop > 300
      }

      // 2. Check DaNangSection bottom position (hide if scrolled past the end of DaNangSection)
      const daNangSection = document.getElementById('da-nang-section')
      if (daNangSection) {
        if (shouldShow) {
          const daNangRect = daNangSection.getBoundingClientRect()
          const daNangBottom = daNangRect.bottom + scrollTop
          if (viewportBottom >= daNangBottom - 300) {
            shouldShow = false
          }
        }
      } else {
        // Default check: hide at Footer on other pages
        const footer =
          document.querySelector('footer') || document.querySelector('.footer')
        if (footer && shouldShow) {
          const footerRect = footer.getBoundingClientRect()
          const footerTop = footerRect.top + scrollTop
          if (viewportBottom >= footerTop - 100) {
            shouldShow = false
          }
        }
      }

      setIsVisible(shouldShow)
      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop
    }

    // Initialize state
    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  if (!isMounted) return null

  return createPortal(
    <div
      style={{
        position: 'fixed',
        zIndex: 99999,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateX(0)' : 'translateX(-1000px)',
        pointerEvents: isVisible ? 'auto' : 'none',
        cursor: 'pointer',
        visibility: isVisible ? 'visible' : 'hidden',
        transition:
          'opacity 0.4s ease, transform 1.5s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.4s',
      }}
      className='vn-girl fixed xl:-bottom-7 xl:left-1 -left-15 -bottom-[100px] flex items-center justify-center group scale-50'
    >
      <div className='relative scale-[0.6] xl:scale-100 ml-[-8.4%] xl:ml-0 -top-[134%]'>
        <div className='absolute -top-[18.5%] -right-[110%] z-10'>
          <Image
            src='/assets/images/bubble-text.png'
            alt='Text bubble'
            width={310}
            height={140}
            className='drop-shadow-lg'
          />
          <div className='absolute top-0 w-full h-full flex flex-col justify-center items-center gap-4 pb-2'>
            <NavigationButton
              theme='red'
              onClick={() => window.open('/form', '_blank')}
            >
              お問い合わせ
            </NavigationButton>
          </div>
        </div>
        <Image
          src='/assets/images/vietnamese-girl.png'
          alt='Vietnamese girl'
          width={216}
          height={323}
          className='relative z-20'
        />
      </div>
    </div>,
    document.body
  )
}

export default VnGirl
