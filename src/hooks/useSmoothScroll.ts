'use client'
import { gsap, ScrollSmoother, ScrollTrigger } from '@/plugins'
import { useGSAP } from '@gsap/react'

export default function useSmoothScroll(enabled: boolean = true) {
  useGSAP(() => {
    if (typeof window === 'undefined' || !enabled) return
    // Register plugins
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother)
    // Create ScrollSmoother instance
    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.5,
      effects: true,
      smoothTouch: 0.1,
      normalizeScroll: true,
    })
    return () => {
      // Clean up on unmount
      smoother.kill()
    }
  }, [enabled])
}
