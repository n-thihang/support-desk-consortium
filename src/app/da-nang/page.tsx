'use client'

import { useEffect, useMemo, useRef, useCallback, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger, ScrollToPlugin } from '@/plugins'
import styles from './page.module.css'
import Image from 'next/image'
import DaNangWelcomeImage from '@assets/images/da-nang-welcome.png'
import Wave7 from '@assets/images/wave-7.png'
import Wave5 from '@assets/images/wave-5.png'
import Wave8 from '@assets/images/wave-8.png'
import Wave9 from '@assets/images/wave-9.png'
import VietnameseGirl from '@assets/images/vietnamese-girl-welcome.png'
import Down from '@assets/images/down.png'
import useElementRef from '@/hooks/useElementRef'
import ViewCanvas from './_components/view-canvas/view-canvas'
import { View } from '@react-three/drei'
import { cardInformation } from './_constants/card-information'
import FloatingCard from './_components/floating-card/floating-card'
import LargeCloud from './_components/large-cloud/large-cloud'
import SmallCloud from './_components/small-cloud/small-cloud'
import CenterCloud from './_components/center-cloud/center-cloud'
import FixedButtonDown from '@/components/fixed-button-down/fixed-button-down'
import ScrollToTopButton from '@/components/scroll-to-top-button/scroll-to-top-button'
import { usePathname } from 'next/navigation'
import Scene from './_components/scene/scene'
import { getStepProgressPoints } from './_constants/step-progress-points'
import { MapProvider } from './_components/floating-map/map-context'
import MapInfoPanel from './_components/floating-map/map-info-panel'
import Link from 'next/link'

interface ObserverInstance {
  isEnabled: boolean
  disable: () => void
  enable: () => void
  kill: () => void
}

interface ScrollTriggerSelf {
  scroll: (value: number) => void
  start: number
}

interface ObserverSelf {
  event: Event
}

gsap.registerPlugin(ScrollTrigger)

function DaNangPage() {
  const currentIndexRef = useRef(0)
  const animatingRef = useRef(false)
  const observerRef = useRef<ObserverInstance | null>(null)
  const [showScrollButton] = useState(true)

  const pathname = usePathname()

  const danangwelcomeImageRef = useElementRef<HTMLDivElement>()

  const primaryLeftRefs = useElementRef<HTMLDivElement>()
  const primaryRightRefs = useElementRef<HTMLDivElement>()

  const text1Ref = useElementRef<HTMLDivElement>()
  const text2Ref = useElementRef<HTMLDivElement>()
  const vietnameseGirlRef = useElementRef<HTMLDivElement>()

  const centerWaveLeft1Ref = useElementRef<HTMLDivElement>()
  const centerWaveLeft2Ref = useElementRef<HTMLDivElement>()
  const centerWaveRight1Ref = useElementRef<HTMLDivElement>()
  const centerWaveRight2Ref = useElementRef<HTMLDivElement>()
  const centerWaveSectionRefs = useElementRef<HTMLDivElement>()
  const centerWaveSectionRefs2 = useElementRef<HTMLDivElement>()
  const swipeSectionRef = useElementRef<HTMLDivElement>()
  const disclaimerRef = useElementRef<HTMLDivElement>()
  const markerHoverRef = useElementRef<HTMLDivElement>()
  const could1Ref = useRef<SVGSVGElement>(null)
  const could2Ref = useRef<SVGSVGElement>(null)
  const could3Ref = useRef<SVGSVGElement>(null)
  const could4Ref = useRef<SVGSVGElement>(null)
  const could5Ref = useRef<SVGSVGElement>(null)
  const could6Ref = useRef<SVGSVGElement>(null)
  const could7Ref = useRef<SVGSVGElement>(null)
  const could8Ref = useRef<SVGSVGElement>(null)
  const could9Ref = useRef<SVGSVGElement>(null)
  const could10Ref = useRef<SVGSVGElement>(null)
  const could11Ref = useRef<SVGSVGElement>(null)
  const could12Ref = useRef<SVGSVGElement>(null)
  const could13Ref = useRef<SVGSVGElement>(null)
  const could14Ref = useRef<SVGSVGElement>(null)
  const could15Ref = useRef<SVGSVGElement>(null)
  const could16Ref = useRef<SVGSVGElement>(null)
  const could17Ref = useRef<SVGSVGElement>(null)
  const could18Ref = useRef<SVGSVGElement>(null)
  const could19Ref = useRef<SVGSVGElement>(null)
  const could20Ref = useRef<SVGSVGElement>(null)
  const mapSectionRef = useElementRef<HTMLDivElement>()
  const viewCanvasRef = useRef<HTMLCanvasElement>(null)
  const floatingCardsContainerRef = useElementRef<HTMLDivElement>()
  const floatingButtonsRef = useElementRef<HTMLDivElement>()
  const centerWaveLeftRefs = useMemo(
    () => [centerWaveLeft1Ref, centerWaveLeft2Ref],
    [centerWaveLeft1Ref, centerWaveLeft2Ref]
  )
  const centerWaveRightRefs = useMemo(
    () => [centerWaveRight1Ref, centerWaveRight2Ref],
    [centerWaveRight1Ref, centerWaveRight2Ref]
  )

  const cloudRefs = useMemo(
    () => [
      could1Ref,
      could2Ref,
      could3Ref,
      could4Ref,
      could5Ref,
      could6Ref,
      could7Ref,
      could8Ref,
      could9Ref,
      could10Ref,
      could11Ref,
      could12Ref,
      could13Ref,
      could14Ref,
      could15Ref,
      could16Ref,
      could17Ref,
      could18Ref,
      could19Ref,
      could20Ref,
    ],
    [
      could1Ref,
      could2Ref,
      could3Ref,
      could4Ref,
      could5Ref,
      could6Ref,
      could7Ref,
      could8Ref,
      could9Ref,
      could10Ref,
      could11Ref,
      could12Ref,
      could13Ref,
      could14Ref,
      could15Ref,
      could16Ref,
      could17Ref,
      could18Ref,
      could19Ref,
      could20Ref,
    ]
  )
  const scrollToComponent = useCallback(
    (id: string) => {
      gsap.registerPlugin(ScrollToPlugin)

      // Check if we're on the home page
      if (pathname !== '/') {
        // Navigate to home page with hash
        window.location.href = `/#${id}`
        return
      }

      const component = document.getElementById(id)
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
    },
    [pathname]
  )

  const showSectionImmediate = useCallback(
    (index: number, swipePanels: Element[]) => {
      const wrap = (i: number) =>
        ((i % swipePanels.length) + swipePanels.length) % swipePanels.length
      index = wrap(index)

      swipePanels.forEach((panel, i) => {
        if (i === index) {
          gsap.set(panel, { yPercent: 0, zIndex: i })
        } else if (i > index) {
          gsap.set(panel, { yPercent: 100, zIndex: i })
        } else {
          gsap.set(panel, { yPercent: 0, zIndex: i })
        }
      })

      currentIndexRef.current = index
      animatingRef.current = false
    },
    []
  )

  const gotoSection = useCallback(
    (index: number, swipePanels: Element[]) => {
      const mediaQuery = globalThis.matchMedia('(min-width: 1280px)')
      // Prevent loop - check boundaries
      if (index < 0 || index >= swipePanels.length) {
        if (index === swipePanels.length) {
          observerRef.current?.disable()
        }
        return
      }

      if (animatingRef.current || index === currentIndexRef.current) return
      animatingRef.current = true

      const prevIndex = currentIndexRef.current

      // Kill all ongoing tweens
      ;[
        primaryLeftRefs,
        primaryRightRefs,
        ...centerWaveLeftRefs,
        ...centerWaveRightRefs,
        text1Ref,
        text2Ref,
        danangwelcomeImageRef,
        vietnameseGirlRef,
        mapSectionRef,
        ...cloudRefs,
        centerWaveSectionRefs,
        centerWaveSectionRefs2,
      ].forEach(r => {
        if (!r) return
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const el = (r as any).current
        if (el) gsap.killTweensOf(el)
      })

      const scrollingDown = index > prevIndex

      // Handle panel transitions
      const target = scrollingDown ? swipePanels[index] : swipePanels[index + 1]

      const specials: Promise<void>[] = []

      // Section 0 -> 1: Split waves, welcome image up, text1 appears
      if (prevIndex === 0 && index === 1) {
        const tlSpecial = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
        const pLeft = primaryLeftRefs?.current
        const pRight = primaryRightRefs?.current
        const welcomeImage = danangwelcomeImageRef?.current
        const text1 = text1Ref.current
        const waveLeft = centerWaveLeftRefs[0]?.current
        const waveRight = centerWaveRightRefs[0]?.current

        if (text1) {
          gsap.set(text1, { autoAlpha: 0, y: '20vh' })
          tlSpecial.fromTo(
            text1,
            { autoAlpha: 0, y: '20vh' },
            {
              autoAlpha: 1,
              y: 0,
              // immediateRender: false,
              overwrite: 'auto',
            },
            0.05
          )
        }

        if (welcomeImage) {
          gsap.set(welcomeImage, { autoAlpha: 1, y: 0 })
          tlSpecial.fromTo(
            welcomeImage,
            { autoAlpha: 1, y: 0 },
            {
              autoAlpha: 0,
              y: -354,
              // immediateRender: false,
              overwrite: 'auto',
            },
            0.05
          )
        }

        if (pLeft) {
          tlSpecial.to(
            pLeft,
            {
              xPercent: -50,
              duration: 0.9,
              // immediateRender: false,
              overwrite: 'auto',
            },
            0
          )
        }
        if (pRight) {
          tlSpecial.to(
            pRight,
            {
              xPercent: mediaQuery.matches ? 50 : 70,
              duration: 0.9,
              // immediateRender: false,
              overwrite: 'auto',
            },
            0
          )
        }

        if (waveLeft && waveRight) {
          tlSpecial.to(
            [waveLeft, waveRight],
            {
              opacity: 1,
              scale: 1,
              duration: 0.6,
              // immediateRender: false,
              overwrite: 'auto',
            },
            0.3
          )
        }

        specials.push(
          new Promise(resolve => {
            tlSpecial.eventCallback('onComplete', () => resolve())
            tlSpecial.play()
          })
        )
      }

      // Section 1 -> 0: Reset waves, welcome image down, text1 disappears
      if (prevIndex === 1 && index === 0) {
        const tlReset = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
        const pLeft = primaryLeftRefs?.current
        const pRight = primaryRightRefs?.current
        const welcomeImage = danangwelcomeImageRef.current
        const text1 = text1Ref.current
        const waveLeft = centerWaveLeftRefs[0]?.current
        const waveRight = centerWaveRightRefs[0]?.current

        if (welcomeImage) {
          gsap.set(welcomeImage, { autoAlpha: 0, y: -354 })
          tlReset.fromTo(
            welcomeImage,
            { autoAlpha: 0, y: -354 },
            {
              autoAlpha: 1,
              y: 0,
              // immediateRender: false,
              overwrite: 'auto',
            },
            0.18
          )
        }

        if (text1) {
          gsap.set(text1, { autoAlpha: 1, y: 0 })
          tlReset.fromTo(
            text1,
            { autoAlpha: 1, y: 0 },
            {
              autoAlpha: 0,
              y: '20vh',
              // immediateRender: false,
              overwrite: 'auto',
            },
            0.18
          )
        }

        if (waveLeft && waveRight) {
          tlReset.to(
            [waveLeft, waveRight],
            {
              opacity: 0,
              duration: 0.6,
              ease: 'power2.out',
            },
            0.12
          )
        }

        if (pLeft) {
          tlReset.to(
            pLeft,
            { xPercent: 0, yPercent: 0, rotation: 0, duration: 0.7 },
            0.12
          )
        }
        if (pRight) {
          tlReset.to(
            pRight,
            { xPercent: 0, yPercent: 0, rotation: 0, duration: 0.7 },
            0.12
          )
        }

        specials.push(
          new Promise(resolve => {
            tlReset.eventCallback('onComplete', () => resolve())
            tlReset.play()
          })
        )
      }

      // Section 1 -> 2: Text1 out, text2 in, waves expand, primary waves fade
      if (prevIndex === 1 && index === 2) {
        const tlExpand = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
        const pLeft = primaryLeftRefs?.current
        const pRight = primaryRightRefs?.current
        const text1 = text1Ref.current
        const text2 = text2Ref.current
        const waveLeft = centerWaveLeftRefs[0]?.current
        const waveRight = centerWaveRightRefs[0]?.current

        if (text1) {
          tlExpand.to(
            text1,
            {
              autoAlpha: 0,
              duration: 0.6,
              ease: 'power2.inOut',
              // immediateRender: false,
              overwrite: 'auto',
            },
            0
          )
        }
        if (text2) {
          gsap.set(text2, { autoAlpha: 0 })
          tlExpand.to(
            text2,
            {
              autoAlpha: 1,
              duration: 0.6,
              ease: 'power2.inOut',
              immediateRender: false,
              overwrite: 'auto',
            },
            0.3
          )
        }

        if (pLeft) {
          tlExpand.to(
            pLeft,
            {
              autoAlpha: 0,
              duration: 0.9,
              immediateRender: false,
              overwrite: 'auto',
            },
            0
          )
        }
        if (pRight) {
          tlExpand.to(
            pRight,
            {
              autoAlpha: 0,
              duration: 0.9,
              immediateRender: false,
              overwrite: 'auto',
            },
            0
          )
        }

        if (waveLeft && waveRight) {
          tlExpand.to(
            [waveLeft, waveRight],
            {
              scale: 2,
              duration: 0.9,
              ease: 'power1.inOut',
              immediateRender: false,
              overwrite: 'auto',
            },
            0
          )
        }

        specials.push(
          new Promise(resolve => {
            tlExpand.eventCallback('onComplete', () => resolve())
            tlExpand.play()
          })
        )
      }

      // Section 2 -> 1: Text2 out, text1 in, waves shrink, primary waves appear
      if (prevIndex === 2 && index === 1) {
        const tlShrink = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
        const pLeft = primaryLeftRefs?.current
        const pRight = primaryRightRefs?.current
        const text1 = text1Ref.current
        const text2 = text2Ref.current
        const waveLeft = centerWaveLeftRefs[0]?.current
        const waveRight = centerWaveRightRefs[0]?.current

        if (text2) {
          tlShrink.to(
            text2,
            {
              autoAlpha: 0,
              duration: 0.6,
              ease: 'power2.inOut',
              immediateRender: false,
              overwrite: 'auto',
            },
            0
          )
        }
        if (text1) {
          tlShrink.to(
            text1,
            {
              autoAlpha: 1,
              duration: 0.6,
              ease: 'power2.inOut',
              immediateRender: false,
              overwrite: 'auto',
            },
            0.3
          )
        }

        if (pLeft) {
          tlShrink.to(
            pLeft,
            {
              autoAlpha: 1,
              xPercent: -50,
              duration: 0.7,
              immediateRender: false,
              overwrite: 'auto',
            },
            0.12
          )
        }
        if (pRight) {
          tlShrink.to(
            pRight,
            {
              autoAlpha: 1,
              xPercent: 50,
              duration: 0.7,
              immediateRender: false,
              overwrite: 'auto',
            },
            0.12
          )
        }

        if (waveLeft && waveRight) {
          tlShrink.to(
            [waveLeft, waveRight],
            {
              scale: 1,
              duration: 0.7,
              ease: 'power1.inOut',
              immediateRender: false,
              overwrite: 'auto',
            },
            0.12
          )
        }

        specials.push(
          new Promise(resolve => {
            tlShrink.eventCallback('onComplete', () => resolve())
            tlShrink.play()
          })
        )
      }

      // Section 2 -> 3: Waves separate, text2 up, vietnamese girl appears, center waves appear
      if (prevIndex === 2 && index === 3) {
        const tlSeparate = gsap.timeline({ defaults: { ease: 'power2.inOut' } })

        const text2 = text2Ref.current
        const vietnameseGirl = vietnameseGirlRef.current
        const waveLeft = centerWaveLeftRefs[0]?.current
        const waveRight = centerWaveRightRefs[0]?.current
        const waveCenterLeft = centerWaveLeftRefs[1]?.current
        const waveCenterRight = centerWaveRightRefs[1]?.current

        if (text2) {
          gsap.set(text2, { autoAlpha: 1, y: 0 })
          tlSeparate.fromTo(
            text2,
            { autoAlpha: 1, y: 0 },
            {
              autoAlpha: 0,
              y: -200,
              duration: 0.6,
              immediateRender: false,
              overwrite: 'auto',
            },
            0.05
          )
        }

        if (vietnameseGirl) {
          gsap.set(vietnameseGirl, { autoAlpha: 0, y: '20vh' })
          tlSeparate.fromTo(
            vietnameseGirl,
            { autoAlpha: 0, y: '20vh' },
            {
              autoAlpha: 1,
              y: 0,
              yPercent: mediaQuery.matches ? 0 : 70,
              immediateRender: false,
              overwrite: 'auto',
            },
            0.05
          )
        }

        if (waveLeft) {
          tlSeparate.to(
            waveLeft,
            {
              xPercent: -100,
              scale: 1,
              duration: 1.2,
              ease: 'power2.out',
              immediateRender: false,
              overwrite: 'auto',
            },
            0.2
          )
        }

        if (waveRight) {
          tlSeparate.to(
            waveRight,
            {
              xPercent: 130,
              scale: 1,
              duration: 1.2,
              ease: 'power2.out',
              immediateRender: false,
              overwrite: 'auto',
            },
            0.2
          )
        }

        if (waveCenterLeft) {
          gsap.set(waveCenterLeft, { opacity: 0, scale: 0.5 })
          tlSeparate.to(
            waveCenterLeft,
            {
              opacity: 1,
              scale: 1.2,
              duration: 1.2,
              ease: 'power2.out',
              immediateRender: false,
              overwrite: 'auto',
            },
            0.2
          )
        }

        if (waveCenterRight) {
          gsap.set(waveCenterRight, { opacity: 0, scale: 0.5 })
          tlSeparate.to(
            waveCenterRight,
            {
              opacity: 1,
              scale: 1.2,
              duration: 1.2,
              ease: 'power2.out',
              immediateRender: false,
              overwrite: 'auto',
            },
            0.2
          )
        }

        specials.push(
          new Promise(resolve => {
            tlSeparate.eventCallback('onComplete', () => {
              resolve()
            })
            tlSeparate.play()
          })
        )
      }

      // Section 3 -> 2: Vietnamese girl disappears, text2 returns, waves return
      if (prevIndex === 3 && index === 2) {
        const tlReturn = gsap.timeline({ defaults: { ease: 'power2.inOut' } })

        const text2 = text2Ref.current
        const vietnameseGirl = vietnameseGirlRef.current
        const waveLeft = centerWaveLeftRefs[0]?.current
        const waveRight = centerWaveRightRefs[0]?.current
        const waveCenterLeft = centerWaveLeftRefs[1]?.current
        const waveCenterRight = centerWaveRightRefs[1]?.current

        if (vietnameseGirl) {
          tlReturn.to(
            vietnameseGirl,
            {
              autoAlpha: 0,
              y: '20vh',
              duration: 0.6,
              ease: 'power2.inOut',
              immediateRender: false,
              overwrite: 'auto',
            },
            0
          )
        }

        if (text2) {
          gsap.set(text2, { autoAlpha: 0, y: -200 })
          tlReturn.fromTo(
            text2,
            { autoAlpha: 0, y: -354 },
            {
              autoAlpha: 1,
              y: 0,
              immediateRender: false,
              overwrite: 'auto',
            },
            0.18
          )
        }

        if (waveLeft) {
          tlReturn.to(
            waveLeft,
            {
              xPercent: 0,
              scale: 2,
              duration: 1.2,
              ease: 'power2.inOut',
              immediateRender: false,
              overwrite: 'auto',
            },
            0.2
          )
        }

        if (waveRight) {
          tlReturn.to(
            waveRight,
            {
              xPercent: 0,
              scale: 2,
              duration: 1.2,
              ease: 'power2.inOut',
              immediateRender: false,
              overwrite: 'auto',
            },
            0.2
          )
        }

        if (waveCenterLeft) {
          tlReturn.to(
            waveCenterLeft,
            {
              opacity: 0,
              scale: 0.5,
              duration: 1.2,
              ease: 'power2.inOut',
              immediateRender: false,
              overwrite: 'auto',
            },
            0.2
          )
        }

        if (waveCenterRight) {
          tlReturn.to(
            waveCenterRight,
            {
              opacity: 0,
              scale: 0.5,
              duration: 1.2,
              ease: 'power2.inOut',
              immediateRender: false,
              overwrite: 'auto',
            },
            0.2
          )
        }

        specials.push(
          new Promise(resolve => {
            tlReturn.eventCallback('onComplete', () => resolve())
            tlReturn.play()
          })
        )
      }

      // Section 3 -> 4: Waves fall, clouds cover the screen
      if (prevIndex === 3 && index === 4) {
        const tlFall = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
        const tlCloudsOut = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
        })
        const waveLeft = centerWaveLeftRefs[0]?.current
        const waveRight = centerWaveRightRefs[0]?.current
        const waveCenterLeft = centerWaveLeftRefs[1]?.current
        const waveCenterRight = centerWaveRightRefs[1]?.current
        const centerWaveSection = centerWaveSectionRefs?.current
        const centerWaveSection2 = centerWaveSectionRefs2?.current
        const vietnameseGirl = vietnameseGirlRef.current

        const cloud1 = could1Ref?.current
        const cloud2 = could2Ref?.current
        const cloud3 = could3Ref?.current
        const cloud4 = could4Ref?.current
        const cloud5 = could5Ref?.current
        const cloud6 = could6Ref?.current
        const cloud7 = could7Ref?.current
        const cloud8 = could8Ref?.current
        const cloud9 = could9Ref?.current
        const cloud10 = could10Ref?.current
        const cloud11 = could11Ref?.current

        if (cloud1) {
          tlCloudsOut.fromTo(
            cloud1,
            {
              x: 3000,
              // opacity: 1,
              zIndex: 9999,
            },
            {
              x: mediaQuery.matches ? 1500 : 200,
              y: -50,
              opacity: 1,
              scale: mediaQuery.matches ? 1.6 : 1,
              zIndex: 9999,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud2) {
          tlCloudsOut.fromTo(
            cloud2,
            {
              x: 3000,
              y: 635,
              scale: mediaQuery.matches ? 3.5 : 1.5,
              rotate: '355deg',
              zIndex: 9999,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? 1400 : 150,
              opacity: 1,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud3) {
          tlCloudsOut.fromTo(
            cloud3,
            {
              x: -2000,
              // opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? 300 : 50,
              y: -120,
              scale: mediaQuery.matches ? 1.2 : 0.8,
              opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud4) {
          tlCloudsOut.fromTo(
            cloud4,
            {
              x: 2000,
              y: 600,
              scale: mediaQuery.matches ? 4 : 2,
              rotate: '354deg',
              zIndex: 9998,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? -105 : -20,
              opacity: 1,
              duration: 1.6,
            },
            0
          )
        }
        if (cloud5) {
          tlCloudsOut.fromTo(
            cloud5,
            {
              x: 3000,
              y: 500,
              zIndex: 9997,
              scale: mediaQuery.matches ? 1.8 : 0.8,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? 600 : 50,
              y: 415,
              opacity: 1,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud6) {
          tlCloudsOut.fromTo(
            cloud6,
            {
              x: -2000,
              y: 735,
              opacity: 1,
              duration: 1.6,
              scale: mediaQuery.matches ? 2 : 1,
              zIndex: 9999,
            },
            {
              x: mediaQuery.matches ? -57 : -20,
              y: 735,
              opacity: 1,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud7) {
          tlCloudsOut.fromTo(
            cloud7,
            {
              x: -2000,
              // opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? -140 : -135,
              y: -120,
              opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            0
          )
        }
        if (cloud8) {
          tlCloudsOut.fromTo(
            cloud8,
            {
              x: 3000,
              y: 730,
              // opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? 1600 : 200,
              y: 730,
              scale: mediaQuery.matches ? 2.5 : 1.5,
              opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            0
          )
        }
        if (cloud9) {
          tlCloudsOut.fromTo(
            cloud9,
            {
              x: -3000,
              y: 280,
              zIndex: 9996,
              scale: mediaQuery.matches ? 1.75 : 1,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? 600 : -140,
              opacity: 1,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud10) {
          tlCloudsOut.fromTo(
            cloud10,
            {
              x: -3000,
              y: 170,
              zIndex: 9995,
              scale: mediaQuery.matches ? 2.7 : 1.5,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? 500 : 40,
              opacity: 1,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud11) {
          tlCloudsOut.fromTo(
            cloud11,
            {
              x: 3000,
              y: 80,
              zIndex: 9995,
              scale: mediaQuery.matches ? 1.3 : 0.6,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? 750 : 100,
              opacity: 1,
              duration: 1.6,
            },
            0.12
          )
        }

        if (vietnameseGirlRef) {
          setTimeout(() => {
            tlFall.to(
              vietnameseGirl,
              {
                opacity: 0,
                visibility: 'hidden',
              },
              0
            )
          }, 1600)
        }
        setTimeout(() => {
          if (centerWaveSection || centerWaveSection2) {
            gsap.to(centerWaveSection, { visibility: 'hidden', duration: 0 })
            gsap.to(centerWaveSection2, { visibility: 'hidden', duration: 0 })
          }
        }, 1000)

        if (waveLeft) {
          tlFall.to(
            waveLeft,
            {
              y: '100vh',
              rotation: 10,
              duration: 1.5,
              ease: 'power2.in',
              immediateRender: false,
              overwrite: 'auto',
            },
            0
          )
          setTimeout(() => {
            gsap.to(waveLeft, { visibility: 'hidden', duration: 0 })
          }, 1000)
        }

        if (waveRight) {
          tlFall.to(
            waveRight,
            {
              y: '100vh',
              rotation: -10,
              duration: 1.5,
              ease: 'power2.in',
              immediateRender: false,
              overwrite: 'auto',
            },
            0
          )
          setTimeout(() => {
            gsap.to(waveRight, { visibility: 'hidden', duration: 0 })
          }, 1000)
        }

        if (waveCenterLeft) {
          tlFall.to(
            waveCenterLeft,
            {
              y: '120vh',
              rotation: 15,
              duration: 1.6,
              ease: 'power2.in',
              immediateRender: false,
              overwrite: 'auto',
            },
            0
          )
          setTimeout(() => {
            gsap.to(waveCenterLeft, { visibility: 'hidden', duration: 0 })
          }, 1000)
        }

        if (waveCenterRight) {
          tlFall.to(
            waveCenterRight,
            {
              y: '120vh',
              rotation: -15,
              duration: 1.6,
              ease: 'power2.in',
              immediateRender: false,
              overwrite: 'auto',
            },
            0
          )
          setTimeout(() => {
            gsap.to(waveCenterRight, { visibility: 'hidden', duration: 0 })
          }, 1000)
        }

        specials.push(
          new Promise(resolve => {
            tlFall.eventCallback('onComplete', () => resolve())
            tlFall.play()
          })
        )
      }

      // Section 4 -> 3: Vietnamese girl appears, waves rise
      if (prevIndex === 4 && index === 3) {
        const tlRise = gsap.timeline({ defaults: { ease: 'power2.out' } })
        const tlCloudsOut = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
        })
        const tlFall = gsap.timeline({ defaults: { ease: 'power2.inOut' } })

        const waveLeft = centerWaveLeftRefs[0]?.current
        const waveRight = centerWaveRightRefs[0]?.current
        const waveCenterLeft = centerWaveLeftRefs[1]?.current
        const waveCenterRight = centerWaveRightRefs[1]?.current
        const centerWaveSection = centerWaveSectionRefs?.current
        const centerWaveSection2 = centerWaveSectionRefs2?.current
        const swipeSection = swipeSectionRef.current
        const mapSection = mapSectionRef.current
        const vietnameseGirl = vietnameseGirlRef.current

        const cloud1 = could1Ref?.current
        const cloud2 = could2Ref?.current
        const cloud3 = could3Ref?.current
        const cloud4 = could4Ref?.current
        const cloud5 = could5Ref?.current
        const cloud6 = could6Ref?.current
        const cloud7 = could7Ref?.current
        const cloud8 = could8Ref?.current
        const cloud9 = could9Ref?.current
        const cloud10 = could10Ref?.current
        const cloud11 = could11Ref?.current

        if (cloud1) {
          tlCloudsOut.to(
            cloud1,
            {
              x: mediaQuery.matches ? 3000 : 600,
              // opacity: 1,
              zIndex: 9999,
            },
            0.12
          )
        }
        if (cloud2) {
          tlCloudsOut.to(
            cloud2,
            {
              x: 3000,
              y: 635,
              scale: 3.5,
              rotate: '355deg',
              zIndex: 9999,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud3) {
          tlCloudsOut.to(
            cloud3,
            {
              x: -2000,
              // opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud4) {
          tlCloudsOut.to(
            cloud4,
            {
              x: 2000,
              y: 600,
              scale: 4,
              rotate: '354deg',
              zIndex: 9998,
              duration: 1.6,
            },
            0
          )
        }
        if (cloud5) {
          tlCloudsOut.to(
            cloud5,
            {
              x: 3000,
              y: 500,
              zIndex: 9997,
              scale: 1.5,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud6) {
          tlCloudsOut.to(
            cloud6,
            {
              x: -2000,
              y: 735,
              opacity: 1,
              duration: 1.6,
              scale: 2,
              zIndex: 9999,
            },
            0.12
          )
        }
        if (cloud7) {
          tlCloudsOut.to(
            cloud7,
            {
              x: -2000,
              // opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            0
          )
        }
        if (cloud8) {
          tlCloudsOut.to(
            cloud8,
            {
              x: 3000,
              y: 730,
              // opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            0
          )
        }
        if (cloud9) {
          tlCloudsOut.to(
            cloud9,
            {
              x: -3000,
              y: 290,
              zIndex: 9996,
              scale: 1.45,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud10) {
          tlCloudsOut.to(
            cloud10,
            {
              x: -3000,
              y: 170,
              zIndex: 9995,
              scale: 2.5,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud11) {
          tlCloudsOut.to(
            cloud11,
            {
              x: 3000,
              y: 80,
              zIndex: 9995,
              scale: 1.3,
              duration: 1.6,
            },
            0.12
          )
        }

        if (mapSection) {
          tlRise.to(
            mapSection,
            {
              opacity: 0,
            },
            0
          )
        }

        if (vietnameseGirlRef) {
          tlFall.to(
            vietnameseGirl,
            {
              opacity: 1,
              visibility: 'visible',
            },
            0
          )
        }
        if (centerWaveSection) {
          tlFall.to(
            centerWaveSection,
            {
              visibility: 'hidden',
            },
            0
          )
        }
        if (centerWaveSection2) {
          tlFall.to(
            centerWaveSection2,
            {
              visibility: 'hidden',
            },
            0
          )
        }
        if (waveLeft) {
          tlRise.to(
            waveLeft,
            {
              y: 0,
              rotation: 0,
              duration: 1.5,
              ease: 'power2.out',
              immediateRender: false,
              overwrite: 'auto',
              visibility: 'visible',
            },
            0
          )
        }

        if (waveRight) {
          tlRise.to(
            waveRight,
            {
              y: 0,
              rotation: 0,
              duration: 1.5,
              ease: 'power2.out',
              immediateRender: false,
              overwrite: 'auto',
              visibility: 'visible',
            },
            0
          )
        }

        if (waveCenterLeft) {
          tlRise.to(
            waveCenterLeft,
            {
              y: 0,
              rotation: 0,
              duration: 1.6,
              ease: 'power2.out',
              immediateRender: false,
              overwrite: 'auto',
              visibility: 'visible',
            },
            0
          )
        }

        if (waveCenterRight) {
          tlRise.to(
            waveCenterRight,
            {
              y: 0,
              rotation: 0,
              duration: 1.6,
              ease: 'power2.out',
              immediateRender: false,
              overwrite: 'auto',
              visibility: 'visible',
            },
            0
          )
        }

        if (swipeSection) {
          tlRise.to(
            swipeSection,
            {
              opacity: 1,
            },
            0
          )
        }

        specials.push(
          new Promise(resolve => {
            tlRise.eventCallback('onComplete', () => resolve())
            tlRise.play()
          })
        )
      }

      // Section 4 -> 5: a lot of cloud appears, small cloud appears
      if (prevIndex === 4 && index === 5) {
        const tlHiddenSection = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
        })
        const tlCloudsOut = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
        })

        const swipeSection = swipeSectionRef.current
        const mapSection = mapSectionRef.current

        const cloud1 = could1Ref?.current
        const cloud2 = could2Ref?.current
        const cloud3 = could3Ref?.current
        const cloud4 = could4Ref?.current
        const cloud5 = could5Ref?.current
        const cloud6 = could6Ref?.current
        const cloud7 = could7Ref?.current
        const cloud8 = could8Ref?.current
        const cloud9 = could9Ref?.current
        const cloud10 = could10Ref?.current
        const cloud11 = could11Ref?.current

        if (cloud1) {
          tlCloudsOut.to(
            cloud1,
            {
              x: 3000,
              // opacity: 1,
              zIndex: 9999,
            },
            0.12
          )
        }
        if (cloud2) {
          tlCloudsOut.to(
            cloud2,
            {
              x: 3000,
              y: 635,
              scale: mediaQuery.matches ? 3.5 : 1.5,
              rotate: '355deg',
              zIndex: 9999,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud3) {
          tlCloudsOut.to(
            cloud3,
            {
              x: -2000,
              // opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud4) {
          tlCloudsOut.to(
            cloud4,
            {
              x: 2000,
              y: 600,
              scale: mediaQuery.matches ? 4 : 2,
              rotate: '354deg',
              zIndex: 9998,
              duration: 1.6,
            },
            0
          )
        }
        if (cloud5) {
          tlCloudsOut.to(
            cloud5,
            {
              x: 3000,
              y: 500,
              zIndex: 9997,
              scale: mediaQuery.matches ? 1.5 : 0.8,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud6) {
          tlCloudsOut.to(
            cloud6,
            {
              x: -2000,
              y: 735,
              opacity: 1,
              duration: 1.6,
              scale: mediaQuery.matches ? 2 : 1,
              zIndex: 9999,
            },
            0.12
          )
        }
        if (cloud7) {
          tlCloudsOut.to(
            cloud7,
            {
              x: -2000,
              // opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            0
          )
        }
        if (cloud8) {
          tlCloudsOut.to(
            cloud8,
            {
              x: 3000,
              y: 730,
              // opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            0
          )
        }
        if (cloud9) {
          tlCloudsOut.to(
            cloud9,
            {
              x: -3000,
              y: 290,
              zIndex: 9996,
              scale: mediaQuery.matches ? 1.45 : 1,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud10) {
          tlCloudsOut.to(
            cloud10,
            {
              x: -3000,
              y: 170,
              zIndex: 9995,
              scale: mediaQuery.matches ? 2.5 : 1.5,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud11) {
          tlCloudsOut.to(
            cloud11,
            {
              x: 3000,
              y: 80,
              zIndex: 9995,
              scale: mediaQuery.matches ? 1.3 : 0.6,
              duration: 1.6,
            },
            0.12
          )
        }

        if (mapSection) {
          tlHiddenSection.to(
            mapSection,
            {
              opacity: 1,
              visibility: 'visible',
            },
            0
          )
        }

        if (swipeSection) {
          tlHiddenSection.to(
            swipeSection,
            {
              background: 'transparent',
              pointerEvents: 'none',
            },
            0
          )
        }

        // Allow scrolling and set data attribute to indicate map is visible
        const pageContainer = document.querySelector('[data-page="da-nang"]')
        if (pageContainer) {
          pageContainer.setAttribute('data-allow-scroll', 'true')
        }
        document.body.setAttribute('data-map-visible', 'true')

        specials.push(
          new Promise(resolve => {
            tlHiddenSection.eventCallback('onComplete', () => resolve())
            tlHiddenSection.play()
          })
        )
      }

      // Section 5 -> 4
      if (prevIndex === 5 && index === 4) {
        const tlCloudsOut = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
        })
        const tlHiddenSection = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
        })
        const swipeSection = swipeSectionRef.current
        const mapSection = mapSectionRef.current

        const cloud1 = could1Ref?.current
        const cloud2 = could2Ref?.current
        const cloud3 = could3Ref?.current
        const cloud4 = could4Ref?.current
        const cloud5 = could5Ref?.current
        const cloud6 = could6Ref?.current
        const cloud7 = could7Ref?.current
        const cloud8 = could8Ref?.current
        const cloud9 = could9Ref?.current
        const cloud10 = could10Ref?.current
        const cloud11 = could11Ref?.current

        if (cloud1) {
          tlCloudsOut.fromTo(
            cloud1,
            {
              x: 3000,
              // opacity: 1,
              zIndex: 9999,
            },
            {
              x: mediaQuery.matches ? 1500 : 200,
              y: -50,
              opacity: 1,
              scale: mediaQuery.matches ? 1.6 : 1,
              zIndex: 9999,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud2) {
          tlCloudsOut.fromTo(
            cloud2,
            {
              x: 3000,
              y: 635,
              scale: mediaQuery.matches ? 3.5 : 1.5,
              rotate: '355deg',
              zIndex: 9999,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? 1400 : 150,
              opacity: 1,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud3) {
          tlCloudsOut.fromTo(
            cloud3,
            {
              x: -2000,
              // opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? 300 : 50,
              y: -120,
              scale: mediaQuery.matches ? 1.2 : 0.8,
              opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud4) {
          tlCloudsOut.fromTo(
            cloud4,
            {
              x: 2000,
              y: 600,
              scale: mediaQuery.matches ? 4 : 2,
              rotate: '354deg',
              zIndex: 9998,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? -105 : -20,
              opacity: 1,
              duration: 1.6,
            },
            0
          )
        }
        if (cloud5) {
          tlCloudsOut.fromTo(
            cloud5,
            {
              x: 3000,
              y: 500,
              zIndex: 9997,
              scale: mediaQuery.matches ? 1.8 : 0.8,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? 600 : 50,
              y: 415,
              opacity: 1,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud6) {
          tlCloudsOut.fromTo(
            cloud6,
            {
              x: -2000,
              y: 735,
              opacity: 1,
              duration: 1.6,
              scale: mediaQuery.matches ? 2 : 1,
              zIndex: 9999,
            },
            {
              x: mediaQuery.matches ? -57 : -20,
              y: 735,
              opacity: 1,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud7) {
          tlCloudsOut.fromTo(
            cloud7,
            {
              x: -2000,
              // opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? -140 : -135,
              y: -120,
              opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            0
          )
        }
        if (cloud8) {
          tlCloudsOut.fromTo(
            cloud8,
            {
              x: 3000,
              y: 730,
              // opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? 1600 : 200,
              y: 730,
              scale: mediaQuery.matches ? 2.5 : 1.5,
              opacity: 1,
              zIndex: 9999,
              duration: 1.6,
            },
            0
          )
        }
        if (cloud9) {
          tlCloudsOut.fromTo(
            cloud9,
            {
              x: -3000,
              y: 290,
              zIndex: 9996,
              scale: mediaQuery.matches ? 1.45 : 1,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? 600 : -140,
              opacity: 1,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud10) {
          tlCloudsOut.fromTo(
            cloud10,
            {
              x: -3000,
              y: 170,
              zIndex: 9995,
              scale: mediaQuery.matches ? 2.5 : 1.5,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? 500 : 40,
              opacity: 1,
              duration: 1.6,
            },
            0.12
          )
        }
        if (cloud11) {
          tlCloudsOut.fromTo(
            cloud11,
            {
              x: 3000,
              y: 80,
              zIndex: 9995,
              scale: mediaQuery.matches ? 1.3 : 0.6,
              duration: 1.6,
            },
            {
              x: mediaQuery.matches ? 750 : 100,
              opacity: 1,
              duration: 1.6,
            },
            0.12
          )
        }

        if (mapSection) {
          tlHiddenSection.to(
            mapSection,
            {
              opacity: 0,
            },
            1
          )
          tlHiddenSection.to(
            mapSection,
            {
              visibility: 'hidden',
            },
            2
          )
        }

        if (swipeSection) {
          tlHiddenSection.to(
            swipeSection,
            {
              background: ' #064470',
              pointerEvents: 'auto',
            },
            1
          )
        }

        // Remove data attributes when map is hidden
        const pageContainer = document.querySelector('[data-page="da-nang"]')
        if (pageContainer) {
          pageContainer.removeAttribute('data-allow-scroll')
        }
        document.body.removeAttribute('data-map-visible')

        specials.push(
          new Promise(resolve => {
            tlHiddenSection.eventCallback('onComplete', () => resolve())
            tlHiddenSection.play()
          })
        )
      }

      // Panel slide animation (optimized with force3D for GPU acceleration)
      gsap.to(target as gsap.TweenTarget, {
        yPercent: scrollingDown ? 0 : 100,
        ease: 'power1.inOut',
        duration: 0.8,
        force3D: true, // Force GPU acceleration
        onComplete: () => {
          Promise.all([...specials]).then(() => {
            animatingRef.current = false
            if (index === swipePanels.length - 1) {
              observerRef.current?.disable()
            }
          })
        },
      })

      currentIndexRef.current = index
    },
    [
      primaryLeftRefs,
      primaryRightRefs,
      centerWaveLeftRefs,
      centerWaveRightRefs,
      text1Ref,
      text2Ref,
      vietnameseGirlRef,
      danangwelcomeImageRef,
      cloudRefs,
      mapSectionRef,
      swipeSectionRef,
      centerWaveSectionRefs,
      centerWaveSectionRefs2,
    ]
  )

  const handleReloadPage = useCallback(() => {
    window.location.reload()
  }, [])

  const handleScrollDown = useCallback(() => {
    if (animatingRef.current) return

    const currentIndex = currentIndexRef.current
    const swipePanels = gsap.utils.toArray(`.${styles.panel}`)
    const isDesktop = globalThis.matchMedia('(min-width: 1280px)').matches
    const stepProgressPoints = getStepProgressPoints(isDesktop)

    // If we're in sections 0-4, go to next section
    if (currentIndex < swipePanels.length - 1) {
      // Re-enable observer if disabled
      if (observerRef.current && !observerRef.current.isEnabled) {
        observerRef.current.enable()
      }
      gotoSection(currentIndex + 1, swipePanels as Element[])
    }
    // If we're in section 5 (map section), scroll to next camera step
    else if (currentIndex === swipePanels.length - 1) {
      const heroMapSection = document.querySelector('.hero-map')
      if (!heroMapSection) return

      const heroMapTop =
        heroMapSection.getBoundingClientRect().top + window.scrollY
      const heroMapHeight = heroMapSection.scrollHeight
      const currentScroll = window.scrollY
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight

      // Calculate current progress in the hero-map section
      const scrollIntoHeroMap = currentScroll - heroMapTop
      const currentProgress = Math.max(
        0,
        Math.min(1, scrollIntoHeroMap / heroMapHeight)
      )
      // console.log('currentProgress', currentProgress)

      // Find the next step (add small tolerance to avoid getting stuck at current step)
      const nextStepIndex = stepProgressPoints.findIndex(
        progress => progress > currentProgress + 0.001
      )

      if (nextStepIndex !== -1 && nextStepIndex < stepProgressPoints.length) {
        const nextProgress = stepProgressPoints[nextStepIndex]
        if (nextProgress !== undefined) {
          const targetScroll = heroMapTop + nextProgress * heroMapHeight

          const finalScroll = Math.min(
            targetScroll,
            documentHeight - windowHeight
          )

          window.scrollTo({
            top: finalScroll,
            behavior: 'smooth',
          })
        }
      } else {
        window.scrollTo({
          top: documentHeight - windowHeight,
          behavior: 'smooth',
        })
      }
    }
  }, [gotoSection])

  // Ensure page starts at top on load/reload
  useEffect(() => {
    // Disable browser's scroll restoration
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    // Clear scroll memory
    ScrollTrigger.clearScrollMemory('manual')

    // Scroll to top immediately
    window.scrollTo(0, 0)

    const timer = setTimeout(() => {
      window.scrollTo(0, 0)
      ScrollTrigger.refresh(true)
    }, 50)

    return () => {
      // Restore default behavior on cleanup
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'auto'
      }
      clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    let hasTriggeredEndClouds = false
    const mediaQuery = globalThis.matchMedia('(min-width: 1280px)')

    const handleScroll = () => {
      const scrollTop = window.scrollY
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight
      const scrollBottom = scrollTop + windowHeight
      const shouldBeVisible = scrollBottom < documentHeight - 100

      // Check if we're near the end of the page (within 200px)
      const isNearEnd = scrollBottom >= documentHeight - 200

      // Trigger clouds at end of page
      if (isNearEnd && !hasTriggeredEndClouds) {
        hasTriggeredEndClouds = true
        const tlCloudsEnd = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
        })

        const cloud1 = could1Ref?.current
        const cloud2 = could2Ref?.current
        const cloud3 = could3Ref?.current
        const cloud4 = could4Ref?.current
        const cloud5 = could5Ref?.current
        const cloud6 = could6Ref?.current
        const cloud7 = could7Ref?.current
        const cloud8 = could8Ref?.current
        const cloud9 = could9Ref?.current
        const cloud10 = could10Ref?.current
        const cloud11 = could11Ref?.current
        const cloud12 = could12Ref?.current
        const cloud13 = could13Ref?.current
        const viewCanvas = viewCanvasRef?.current
        const floatingButtons = floatingButtonsRef?.current
        const floatingCardsContainer = floatingCardsContainerRef?.current
        const cloudAnimations = [
          {
            cloud: cloud1,
            from: { x: 3000, zIndex: 48 },
            to: {
              x: mediaQuery.matches ? 1500 : 200,
              y: -50,
              opacity: 1,
              scale: mediaQuery.matches ? 1.6 : 1,
              zIndex: 48,
              duration: 1.6,
            },
            delay: 0.12,
          },
          {
            cloud: cloud2,
            from: {
              x: 3000,
              y: 635,
              scale: 3.5,
              rotate: '355deg',
              zIndex: 48,
              duration: 1.6,
            },
            to: {
              x: mediaQuery.matches ? 1400 : 120,
              opacity: 1,
              scale: mediaQuery.matches ? 3.5 : 1.2,
              duration: 1.6,
            },
            delay: 0.12,
          },
          {
            cloud: cloud3,
            from: { x: -2000, zIndex: 48, duration: 1.6 },
            to: {
              x: 525,
              y: -60,
              scale: mediaQuery.matches ? 1.2 : 0.8,
              opacity: 1,
              zIndex: 48,
              duration: 1.6,
            },
            delay: 0.12,
          },
          {
            cloud: cloud4,
            from: {
              x: 2000,
              y: 600,
              scale: 4,
              rotate: '354deg',
              zIndex: 48,
              duration: 1.6,
            },
            to: {
              x: mediaQuery.matches ? -105 : -50,
              y: mediaQuery.matches ? 600 : 500,
              scale: mediaQuery.matches ? 4 : 1,
              opacity: 1,
              duration: 1.6,
            },
            delay: 0,
          },
          {
            cloud: cloud5,
            from: { x: 3000, y: 500, zIndex: 48, scale: 1.5, duration: 1.6 },
            to: {
              x: mediaQuery.matches ? 600 : 50,
              y: mediaQuery.matches ? 415 : 380,
              scale: mediaQuery.matches ? 1.5 : 0.8,
              opacity: 1,
              duration: 1.6,
            },
            delay: 0.12,
          },
          {
            cloud: cloud6,
            from: {
              x: -2000,
              y: 735,
              opacity: 1,
              duration: 1.6,
              scale: 2,
              zIndex: 48,
            },
            to: {
              x: mediaQuery.matches ? -57 : -20,
              y: mediaQuery.matches ? 735 : 670,
              scale: mediaQuery.matches ? 2 : 1.9,
              opacity: 1,
              duration: 1.6,
            },
            delay: 0.12,
          },
          {
            cloud: cloud7,
            from: { x: -2000, zIndex: 48, duration: 1.6 },
            to: {
              x: mediaQuery.matches ? -140 : -135,
              y: -120,
              opacity: 1,
              zIndex: 48,
              duration: 1.6,
              scale: mediaQuery.matches ? 1 : 0.7,
            },
            delay: 0,
          },
          {
            cloud: cloud8,
            from: { x: 3000, y: 730, zIndex: 48, duration: 1.6 },
            to: {
              x: mediaQuery.matches ? 1600 : 200,
              y: 730,
              scale: mediaQuery.matches ? 2.5 : 1.7,
              opacity: 1,
              zIndex: 48,
              duration: 1.6,
            },
            delay: 0,
          },
          {
            cloud: cloud9,
            from: {
              x: -3000,
              y: 290,
              zIndex: 48,
              scale: 1.45,
              duration: 1.6,
            },
            to: {
              x: mediaQuery.matches ? 600 : -111,
              y: mediaQuery.matches ? 290 : 224,
              scale: mediaQuery.matches ? 1.6 : 1,
              opacity: 1,
              duration: 1.6,
            },
            delay: 0.12,
          },
          {
            cloud: cloud10,
            from: { x: -3000, y: 170, zIndex: 48, scale: 3.5, duration: 1.6 },
            to: {
              x: mediaQuery.matches ? 535 : 25,
              scale: mediaQuery.matches ? 3.5 : 1.9,
              opacity: 1,
              duration: 1.6,
            },
            delay: 0.12,
          },
          {
            cloud: cloud11,
            from: { x: 3000, y: 80, zIndex: 48, scale: 1.3, duration: 1.6 },
            to: {
              x: mediaQuery.matches ? 750 : 100,
              scale: mediaQuery.matches ? 1.3 : 0.7,
              opacity: 1,
              duration: 1.6,
            },
            delay: 0.12,
          },
          {
            cloud: cloud12,
            from: {
              x: 2000,
              y: 600,
              scale: 4,
              rotate: '354deg',
              zIndex: 47,
              duration: 1.6,
            },
            to: {
              x: mediaQuery.matches ? -400 : 17,

              y: mediaQuery.matches ? 600 : 420,
              scale: mediaQuery.matches ? 4 : 2.5,
              opacity: 1,
              duration: 1.6,
            },
            delay: 0,
          },
          {
            cloud: cloud13,
            from: {
              x: 2500,
              y: 560,
              scale: 3.5,
              rotate: '355deg',
              zIndex: 47,
              duration: 1.6,
            },
            to: {
              x: mediaQuery.matches ? 1055 : 82,
              y: mediaQuery.matches ? 560 : 525,
              scale: mediaQuery.matches ? 3.5 : 1.8,
              opacity: 1,
              duration: 1.6,
            },
            delay: 0.12,
          },
        ]

        if (viewCanvas) {
          tlCloudsEnd.to(
            viewCanvas,
            { backgroundColor: '#D7F3FF', duration: 1.6 },
            0.12
          )
        }

        if (floatingButtons) {
          tlCloudsEnd.fromTo(
            floatingButtons,
            { opacity: 0, y: 100, visibility: 'hidden' },
            {
              opacity: 1,
              y: 0,
              visibility: 'visible',
              duration: 1.3,
            },
            1
          )
        }

        cloudAnimations.forEach(({ cloud, from, to, delay }) => {
          if (cloud) {
            tlCloudsEnd.fromTo(cloud, from, to, delay)
          }
        })

        if (floatingCardsContainer) {
          tlCloudsEnd.to(floatingCardsContainer, { pointerEvents: 'auto' }, 1)
        }
      }

      // Reset trigger and hide clouds when scrolling back up
      if (!isNearEnd && hasTriggeredEndClouds) {
        hasTriggeredEndClouds = false

        const tlCloudsHide = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
        })

        const cloud1 = could1Ref?.current
        const cloud2 = could2Ref?.current
        const cloud3 = could3Ref?.current
        const cloud4 = could4Ref?.current
        const cloud5 = could5Ref?.current
        const cloud6 = could6Ref?.current
        const cloud7 = could7Ref?.current
        const cloud8 = could8Ref?.current
        const cloud9 = could9Ref?.current
        const cloud10 = could10Ref?.current
        const cloud11 = could11Ref?.current
        const cloud12 = could12Ref?.current
        const cloud13 = could13Ref?.current
        const viewCanvas = viewCanvasRef?.current
        const floatingButtons = floatingButtonsRef?.current
        const floatingCardsContainer = floatingCardsContainerRef?.current

        const cloudHideAnimations = [
          {
            cloud: cloud1,
            to: { x: 3000, opacity: 0, duration: 1.2 },
          },
          {
            cloud: cloud2,
            to: { x: 2500, opacity: 0, duration: 1.2 },
          },
          {
            cloud: cloud3,
            to: { x: -2000, opacity: 0, duration: 1.2 },
          },
          {
            cloud: cloud4,
            to: { x: 2000, opacity: 0, duration: 1.2 },
          },
          {
            cloud: cloud5,
            to: { x: 3000, opacity: 0, duration: 1.2 },
          },
          {
            cloud: cloud6,
            to: { x: -2000, opacity: 0, duration: 1.2 },
          },
          {
            cloud: cloud7,
            to: { x: -2000, opacity: 0, duration: 1.2 },
          },
          {
            cloud: cloud8,
            to: { x: 3000, opacity: 0, duration: 1.2 },
          },
          {
            cloud: cloud9,
            to: { x: -3000, opacity: 0, duration: 1.2 },
          },
          {
            cloud: cloud10,
            to: { x: -3000, opacity: 0, duration: 1.2 },
          },
          {
            cloud: cloud11,
            to: { x: 3000, opacity: 0, duration: 1.2 },
          },
          {
            cloud: cloud12,
            to: { x: 2000, opacity: 0, duration: 1.2 },
          },
          {
            cloud: cloud13,
            to: { x: 2500, opacity: 0, duration: 1.2 },
          },
        ]

        if (viewCanvas) {
          tlCloudsHide.to(
            viewCanvas,
            { backgroundColor: '#FFEDCF', duration: 1.2 },
            0.12
          )
        }

        if (floatingButtons) {
          tlCloudsHide.to(
            floatingButtons,
            {
              opacity: 0,
              y: 100,
              duration: 1.3,
            },
            0
          )
          tlCloudsHide.to(
            floatingButtons,
            {
              visibility: 'hidden',
            },
            0.2
          )
        }

        cloudHideAnimations.forEach(({ cloud, to }) => {
          if (cloud) {
            tlCloudsHide.to(cloud, to, 0)
          }
        })
        if (floatingCardsContainer) {
          tlCloudsHide.to(floatingCardsContainer, { pointerEvents: 'none' }, 1)
        }
      }

      // Hide button when within 100px of bottom
      const tl = gsap.timeline()
      const downButton = document.querySelector('.down-button')
      const scrollToTopButton = document.querySelector('.scroll-to-top-button')

      if (downButton) {
        tl.to(
          downButton,
          {
            // opacity: shouldBeVisible ? 1 : 0,
            zIndex: shouldBeVisible ? 9999 : 0,
            pointerEvents: shouldBeVisible ? 'auto' : 'none',
            duration: 0.3,
            ease: 'power2.inOut',
            rotate: shouldBeVisible ? 0 : 180,
          },
          0
        )
      }
      if (scrollToTopButton) {
        tl.to(
          scrollToTopButton,
          {
            // bottom: shouldBeVisible ? '112px' : '40px',
            // zIndex: shouldBeVisible ? 9999 : 0,
            duration: 0.3,
            ease: 'power2.inOut',
            rotate: shouldBeVisible ? -180 : 0,
          },
          0
        )
      }
      // gsap.fromTo(
      //   '.scroll-to-top-button',
      //   {
      //     rotate: shouldBeVisible ? 0 : 180,
      //     duration: 0.5,
      //     ease: 'power2.inOut',
      //     delay: 0.5,
      //   },
      //   {
      //     rotate: shouldBeVisible ? 180 : 0,
      //     duration: 0.3,
      //     ease: 'power2.inOut',
      //   }
      // )
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Check initial state

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [floatingButtonsRef])

  useEffect(() => {
    const swipePanels = gsap.utils.toArray(`.${styles.panel}`)

    // Set second panel to initial 100%
    gsap.set(`.${styles.yPercent100}`, { yPercent: 100 })

    // Set z-index levels for the swipe panels
    gsap.set(swipePanels, {
      zIndex: i => i,
    })

    // Initialize initial states
    showSectionImmediate(0, swipePanels as Element[])

    const gotoPanel = (index: number, scrollingDown: boolean) => {
      gotoSection(
        scrollingDown ? index + 1 : index - 1,
        swipePanels as Element[]
      )
    }

    observerRef.current = ScrollTrigger.observe({
      target: document.querySelector(`.${styles.swipeSection}`) || window,
      type: 'wheel,touch',
      onUp: () => {
        if (!animatingRef.current) {
          gotoPanel(currentIndexRef.current, true)
        }
      },
      onDown: () => {
        if (!animatingRef.current) {
          gotoPanel(currentIndexRef.current, false)
        }
      },
      wheelSpeed: -1,
      tolerance: 10,
      preventDefault: true,
      // Ignore buttons, links, and header to allow clicking
      ignore:
        'button, a, [role="button"], header, nav, .down-button, [data-clickable]',
      onPress: (self: ObserverSelf) => {
        if (ScrollTrigger.isTouch) {
          self.event.preventDefault()
        }
      },
    }) as ObserverInstance

    // Pin swipe section and initiate observer
    ScrollTrigger.create({
      trigger: `.${styles.swipeSection}`,
      //   pin: true,
      start: 'top top',
      end: '+=10',
      //   markers: {
      //     endColor: 'white',
      //   },
      onEnterBack: (self: ScrollTriggerSelf) => {
        if (observerRef.current?.isEnabled === false) {
          self.scroll(self.start)
          observerRef.current.enable()
          gotoPanel(currentIndexRef.current, false)
        }
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
      observerRef.current?.kill()
      document.body.removeAttribute('data-map-visible')
      // Cleanup scroll lock
      const pageContainer = document.querySelector('[data-page="da-nang"]')
      if (pageContainer) {
        pageContainer.removeAttribute('data-allow-scroll')
      }
    }
  }, [gotoSection, showSectionImmediate])

  return (
    <>
      <div
        data-page='da-nang'
        className={styles.swipeSection}
        ref={swipeSectionRef}
      >
        {/* Section 0 */}
        <section className={`${styles.panel} ${styles.red}`}>
          <div
            ref={danangwelcomeImageRef}
            className='absolute z-[9999] xl:pb-44 top-[50vh] left-1/2 transform -translate-y-1/2 -translate-x-1/2 flex items-center gap-5 flex-col'
          >
            <Image
              draggable={false}
              src={DaNangWelcomeImage}
              alt='da-nang-welcome'
              width={453}
              height={250}
            />
            <div>
              <Image
                draggable={false}
                src={Down}
                alt='down'
                width={140}
                height={140}
                unoptimized
              />
            </div>
          </div>
        </section>

        {/* Section 1 */}
        <section
          className={`${styles.panel} ${styles.purple} ${styles.yPercent100}`}
        >
          <div
            ref={text1Ref}
            style={{ opacity: 0 }}
            className='absolute z-[9998] xl:pb-56 top-[50vh] left-1/2 text-center text-white text-base xl:text-2xl font-bold transform -translate-y-1/2 -translate-x-1/2'
          >
            <p className='break-keep'>
              ダナン市はベトナム中部最大の都市であり、ハン川と東海に面した美しい
            </p>
            <p className='break-keep'>
              都市として知られ、他の沿岸都市にはない魅力を放っています。
            </p>
            <div className='flex justify-center pt-8'>
              <Image
                draggable={false}
                src={Down}
                alt='down'
                width={140}
                height={140}
                unoptimized
              />
            </div>
          </div>
        </section>

        {/* Section 2 */}
        <section
          className={`${styles.panel} ${styles.blue} ${styles.yPercent100}`}
        >
          <div
            ref={text2Ref}
            style={{ opacity: 0 }}
            className='absolute z-[9997] xl:pb-56 top-[50vh] left-1/2 text-center text-white text-base xl:text-xl 2xl:text-2xl font-bold -translate-y-1/2 -translate-x-1/2 xl:px-8 p-4 w-[440px] xl:w-auto xl:text-nowrap'
          >
            <p className='xl:break-keep'>
              広大な自然、世界遺産、治安の良さ、アクセスの{' '}
              <br className='block xl:hidden' />
              良さなどから、多くのヒトが集まるベトナム屈指の{' '}
              <br className='block xl:hidden' />
              リゾート地としてはもちろん、
            </p>
            <p className='xl:break-keep'>
              ベトナム国内の南北、ラオス・タイ・ミャンマーなど{' '}
              <br className='block xl:hidden' />
              他国間の東西を結ぶ陸路・回路の中継地点としての{' '}
              <br className='block xl:hidden' />
              魅力も持ち合わせています。
            </p>
            <p className='xl:break-keep'>
              ダナン経済も堅調に推移しており、特にスマートシティ{' '}
              <br className='block xl:hidden' />
              構想を掲げたICT分野に力を入れています。
            </p>
            <p className='xl:break-keep'>
              また、近年では、ダナン市は都市開発に関して{' '}
              <br className='block xl:hidden' />
              持続可能なアプローチという観点で、{' '}
              <br className='block xl:hidden' />
              戦略的な変化を遂げてきました。
            </p>
            <div className='flex justify-center pt-8'>
              <Image
                draggable={false}
                src={Down}
                alt='down'
                width={140}
                height={140}
                unoptimized
              />
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section
          className={`${styles.panel} ${styles.orange} ${styles.yPercent100}`}
        >
          <div
            className='absolute top-[22vh] left-1/2 -translate-x-1/2 flex flex-col items-center justify-center transform -translate-y-1/2 gap-8'
            ref={vietnameseGirlRef}
            style={{ opacity: 0, zIndex: 9999 }}
          >
            <div className='text-center text-white text-base xl:text-2xl font-bold px-8'>
              <p className='break-keep'>
                商業の中心地であり、重要な交通拠点でもある港を擁するダナン市の
              </p>
              <p className='break-keep'>
                経済は、持続的かつ継続的な成長を続けています。
              </p>
            </div>
            <div>
              <Image
                src={VietnameseGirl}
                alt='vietnamese-girl'
                width={445}
                height={222}
                unoptimized
                draggable={false}
              />
            </div>
            <div>
              <Image
                src={Down}
                alt='down'
                width={140}
                height={140}
                unoptimized
                draggable={false}
              />
            </div>
          </div>
        </section>

        {/* Section 4 */}
        <section className={`${styles.panel} ${styles.yPercent100}`}></section>

        {/* Section 5 */}
        <section className={`${styles.panel} ${styles.yPercent100}`}></section>

        <div
          className='absolute xl:top-[22vh] xl:left-1/2 translate-x-0 xl:-translate-x-1/2 flex flex-col items-center justify-center transform xl:-translate-y-1/2 gap-8 -translate-y-[-70%]'
          ref={vietnameseGirlRef}
          style={{ opacity: 0, zIndex: 9990 }}
        >
          <div className='text-center text-white text-base xl:text-2xl font-bold px-8'>
            <p className='break-keep'>
              商業の中心地であり、重要な交通拠点でもある港を擁するダナン市の
            </p>
            <p className='break-keep'>
              経済は、持続的かつ継続的な成長を続けています。
            </p>
          </div>
          <div>
            <Image
              src={VietnameseGirl}
              alt='vietnamese-girl'
              width={445}
              height={222}
              unoptimized
              draggable={false}
            />
            <div className='flex justify-center'>
              <Image
                src={Down}
                alt='down'
                width={140}
                height={140}
                unoptimized
                draggable={false}
              />
            </div>
          </div>
        </div>

        <div
          ref={primaryLeftRefs}
          className='absolute z-[9999] top-[55vh] left-0 transform translate-x-[-68%] xl:translate-x-unset bottom-0 self-end xl:self-auto xl:translate-x-0'
        >
          <Image draggable={false} src={Wave7} alt='wave-7' width={900} />
        </div>
        <div
          ref={primaryRightRefs}
          className='absolute z-[9999] top-[60vh] right-0 bottom-0 self-end xl:self-auto translate-x-[31%] xl:translate-x-0'
        >
          <Image draggable={false} src={Wave5} alt='wave-5' />
        </div>

        <div
          className='absolute top-[70vh] left-0 xl:left-1/2 translate-x-0 xl:-translate-x-1/2 flex items-end -ml-16 bottom-0 xl:bottom-[unset] self-end xl:self-auto'
          style={{
            zIndex: 9999,
            transformOrigin: 'bottom center',
          }}
          ref={centerWaveSectionRefs}
        >
          <div
            ref={centerWaveLeftRefs[0]}
            style={{
              opacity: 0,
              transformOrigin: 'bottom right',
            }}
          >
            <Image
              draggable={false}
              src={Wave8}
              alt='wave-8'
              width={800}
              height={500}
            />
          </div>

          <div
            ref={centerWaveRightRefs[0]}
            style={{
              opacity: 0,
              transformOrigin: 'bottom left',
            }}
          >
            <Image
              draggable={false}
              src={Wave9}
              alt='wave-9'
              width={1200}
              height={200}
            />
          </div>
        </div>
        <div
          className='absolute top-[70vh] left-0 xl:left-1/2 translate-x-0 xl:-translate-x-1/2 flex items-end bottom-0 xl:bottom-[unset] self-end xl:self-auto'
          style={{ zIndex: 9999 }}
          ref={centerWaveSectionRefs2}
        >
          <div
            ref={centerWaveLeftRefs[1]}
            style={{ transformOrigin: 'top right', opacity: 0 }}
          >
            <Image
              draggable={false}
              src={Wave8}
              alt='wave-10'
              width={600}
              height={200}
            />
          </div>
          <div
            ref={centerWaveRightRefs[1]}
            style={{ transformOrigin: 'top left', opacity: 0 }}
          >
            <Image
              draggable={false}
              src={Wave9}
              alt='wave-11'
              width={900}
              height={200}
            />
          </div>
        </div>

        <LargeCloud ref={could1Ref} />
        <SmallCloud ref={could2Ref} />
        <LargeCloud ref={could3Ref} />
        <SmallCloud customClass='!scale-x-[-1]' ref={could4Ref} />
        <CenterCloud ref={could5Ref} />
        <SmallCloud ref={could6Ref} />
        <LargeCloud ref={could7Ref} />
        <SmallCloud ref={could8Ref} />
        <CenterCloud ref={could9Ref} />
        <SmallCloud ref={could10Ref} />
        <LargeCloud ref={could11Ref} />
        <SmallCloud customClass='!scale-x-[-1]' ref={could12Ref} />
        <SmallCloud ref={could13Ref} />
      </div>

      <FixedButtonDown onClick={handleScrollDown} visible={showScrollButton} />

      <ScrollToTopButton
        customClass='shadow-none !duration-0'
        onClick={handleReloadPage}
        showAtEnd={true}
      />

      <MapProvider>
        <section
          className='relative hero-map opacity-0 invisible'
          ref={mapSectionRef}
        >
          <ViewCanvas ref={viewCanvasRef} customClass='' />

          <View className='map-view w-screen h-screen fixed top-0 left-0'>
            <Scene
              markerHoverRef={markerHoverRef}
              disclaimerRef={disclaimerRef}
            />
          </View>

          <MapInfoPanel />

          <div
            ref={floatingCardsContainerRef}
            className='relative pointer-events-none end-scene'
          >
            <div
              className={`${styles['floating-cards']} h-auto w-full flex flex-col items-end  gap-10`}
            >
              <ul className='w-full'>
                {cardInformation.map(card => (
                  <FloatingCard key={card.id} {...card} />
                ))}
              </ul>
              <div className='w-full h-[500vh] bg-transparent'></div>
            </div>

            <div
              className='flex min-w-[300px] lg:min-w-[1100px] flex-col fixed top-[25vh] left-1/2 -translate-x-1/2 z-[49] opacity-0 invisible gap-5 justify-center items-center'
              ref={floatingButtonsRef}
            >
              <h1 className='text-black text-xl xl:text-4xl font-bold text-center mb-0 xl:mb-10 leading-8 xl:leading-16 w-[290px] md:w-auto'>
                ダナンの魅力をご覧いただき、 <br className='block md:hidden' />
                ありがとうございました。
                <br className='hidden md:block' />
                <br className='block md:hidden' />
                引き続き、ほかのコンテンツもぜひご覧ください。
              </h1>

              <div className='flex flex-col justify-center gap-5'>
                <Link
                  data-clickable='true'
                  className='py-4 px-8 min-w-[240px] text-white text-2xl font-bold rounded-full text-center cursor-pointer border-2 border-app-red bg-app-red hover:bg-white hover:text-app-red transition-colors duration-300 w-full'
                  href={'/form'}
                  target='_blank'
                >
                  お問い合わせ
                </Link>

                <button
                  data-clickable='true'
                  className='py-4 px-8 min-w-[240px] text-app-red text-2xl font-bold rounded-full text-center cursor-pointer border-2 border-app-red bg-[#FFFCF8] hover:bg-app-red hover:text-white transition-colors duration-300 w-full'
                  onClick={() => {
                    scrollToComponent('notification-section')
                  }}
                >
                  お知らせ
                </button>

                <button
                  data-clickable='true'
                  className='py-4 px-8 min-w-[240px] text-app-red text-2xl font-bold rounded-full text-center cursor-pointer border-2 border-app-red bg-[#FFFCF8] hover:bg-app-red hover:text-white transition-colors duration-300 whitespace-nowrap'
                  onClick={() => {
                    window.open('/consortium')
                  }}
                >
                  本コンソーシアムについて
                </button>
              </div>
            </div>
          </div>

          <div
            className='fixed bottom-[30px] left-1/2 -translate-x-1/2 xl:translate-x-0 xl:left-[129px]'
            ref={disclaimerRef}
          >
            <p className='break-keep text-xs xl:text-base'>
              ※参考用のイメージであり、実際の状況とは異なる場合がございます。{' '}
              <br />
              下へスクロールして各スポットを巡りましょう。気になるスポットにカーソルを合わせると、詳細情報をご覧いただけます。
            </p>
          </div>
        </section>
      </MapProvider>
    </>
  )
}

export default DaNangPage
