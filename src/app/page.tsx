'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollToPlugin } from '@/plugins'

import DaNangSection from '@/components/sections/da-nang-section'
import IntroSection from '@/components/sections/intro-section'
import NotificationSection from '@/components/sections/notification-section'
import ConsortiumSection from '@/components/sections/consortium-section'

export default function Home() {
  useEffect(() => {
    const hash = window.location.hash.slice(1)

    if (hash) {
      setTimeout(() => {
        gsap.registerPlugin(ScrollToPlugin)
        const component = document.getElementById(hash)

        if (component) {
          gsap.to(window, {
            duration: 1.5,
            scrollTo: {
              y: component,
              offsetY: 0,
            },
            ease: 'power2.inOut',
          })
        }
      }, 100)
    }
  }, [])

  return (
    <>
      <IntroSection />
      <NotificationSection />
      <ConsortiumSection />
      <DaNangSection />
    </>
  )
}
