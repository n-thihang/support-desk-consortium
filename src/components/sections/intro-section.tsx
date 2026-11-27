'use client'

import Image, { ImageProps } from 'next/image'
import { CSSProperties, useEffect, useState } from 'react'

import useElementRef from '@/hooks/useElementRef'
import { gsap } from '@/plugins'
import DownBlack from '@/components/svgs/down-black'
import GoldenBridgeFront from '@assets/images/golden-bridge-front.png'
import GoldenBridge from '@assets/images/golden-bridge.png'
import Ground1 from '@assets/images/ground-1.png'
import Ground2 from '@assets/images/ground-2.png'
import Ground3 from '@assets/images/ground-3.png'
import Ground3Mobile from '@assets/images/ground-3-mobile.png'
import Ground2Mobile from '@assets/images/ground-2-mobile.png'
import HeaderBg from '@assets/images/header-bg.png'
import HeaderBgMobile from '@assets/images/header-bg-mobile.png'
import LeftFinger from '@assets/images/left-finger.png'
import LeftHand from '@assets/images/left-hand.png'
import LeftMountainShadow from '@assets/images/left-mountain-shadow.png'
import RightFinger from '@assets/images/right-finger.png'
import RightHand from '@assets/images/right-hand.png'
import RightMountainShadow from '@assets/images/right-mountain-shadow.png'
import Sun from '@assets/images/sun_2x.png'
import VietnameseGirl from '@assets/images/vietnamese-girl.png'
import Mountain from '@assets/svgs/moutain.svg'
import Burst1 from '@assets/images/burst/burst-1.png'
import Burst2 from '@assets/images/burst/burst-2.png'
import Burst3 from '@assets/images/burst/burst-3.png'
import Burst4 from '@assets/images/burst/burst-4.jpg'

import { CloudComponent } from '../common/cloud/cloud'

const maskDuration = 4
const maskDelay = 1

export default function IntroSection() {
  const containerRef = useElementRef<HTMLDivElement>()
  const pinRef = useElementRef<HTMLDivElement>()

  const goldenBridge = useElementRef<HTMLImageElement>()
  const goldenBridgeFront = useElementRef<HTMLDivElement>()

  const leftMountainShadow = useElementRef<HTMLImageElement>()
  const rightMountainShadow = useElementRef<HTMLImageElement>()

  const whiteCloud1 = useElementRef<HTMLDivElement>()
  const whiteCloud2 = useElementRef<HTMLDivElement>()
  const whiteCloud3 = useElementRef<HTMLDivElement>()
  const darkCloud1 = useElementRef<HTMLDivElement>()
  const darkCloud2 = useElementRef<HTMLDivElement>()
  const cloud1 = useElementRef<HTMLDivElement>()
  const cloud2 = useElementRef<HTMLDivElement>()
  const cloud3 = useElementRef<HTMLDivElement>()
  const cloud4 = useElementRef<HTMLDivElement>()
  const cloud5 = useElementRef<HTMLDivElement>()
  const sun = useElementRef<HTMLImageElement>()

  const ground1 = useElementRef<HTMLImageElement>()
  const ground2 = useElementRef<HTMLImageElement>()
  const ground3 = useElementRef<HTMLImageElement>()

  const mountain1 = useElementRef<HTMLImageElement>()
  const mountain2 = useElementRef<HTMLImageElement>()
  const mountain3 = useElementRef<HTMLImageElement>()
  const mountain4 = useElementRef<HTMLImageElement>()
  const mountain5 = useElementRef<HTMLImageElement>()

  const mountain21 = useElementRef<HTMLDivElement>()
  const mountain22 = useElementRef<HTMLDivElement>()
  const leftHand = useElementRef<HTMLDivElement>()
  const leftFinger = useElementRef<HTMLDivElement>()
  const rightHand = useElementRef<HTMLDivElement>()
  const rightFinger = useElementRef<HTMLDivElement>()
  const girl = useElementRef<HTMLDivElement>()

  const headerText = useElementRef<HTMLImageElement>()
  const decriptionText = useElementRef<HTMLParagraphElement>()
  const downButton = useElementRef<HTMLDivElement>()

  const goldenBridgeContainer = useElementRef<HTMLDivElement>()

  const burstOverlayRef = useElementRef<HTMLDivElement>()
  const burstPanel1Ref = useElementRef<HTMLDivElement>()
  const burstPanel2Ref = useElementRef<HTMLDivElement>()
  const burstPanel3Ref = useElementRef<HTMLDivElement>()
  const burstPanel4Ref = useElementRef<HTMLDivElement>()

  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mediaQuery = globalThis.matchMedia('(min-width: 1280px)')
    setIsDesktop(mediaQuery.matches)

    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    const mm = gsap.matchMedia()

    // Desktop Animation
    mm.add('(min-width: 1280px)', () => {
      const getBurstScrollDistance = () => pinRef.current?.offsetHeight || 0
      const getScrollRange = () => {
        const containerHeight = containerRef.current?.offsetHeight || 0
        const pinHeight = pinRef.current?.offsetHeight || 0
        return containerHeight - pinHeight - 50
      }

      const baseTrigger = {
        trigger: containerRef.current,
        start: () => `top+=${getBurstScrollDistance()} top`,
        scrub: true,
      }
      const farView = {
        ...baseTrigger,
        end: () => `+=${Math.floor(getScrollRange() * 0.8)}`,
      }
      const normalView = {
        ...baseTrigger,
        end: () => `+=${Math.floor(getScrollRange() * 0.4)}`,
      }
      const nearView = {
        ...baseTrigger,
        end: () => `+=${Math.floor(getScrollRange() * 0.2)}`,
      }

      // --- Auto-loop burst images (time-based, not scroll-driven) ---
      {
        const loopTl = gsap.timeline({ repeat: -1 })
        loopTl.to({}, { duration: maskDelay })
        loopTl.fromTo(
          burstPanel1Ref.current,
          { '--mask-radius': '-40%' },
          {
            '--mask-radius': '150%',
            duration: maskDuration,
            ease: 'power2.inOut',
          }
        )
        loopTl.to({}, { duration: maskDelay })
        loopTl.fromTo(
          burstPanel2Ref.current,
          { '--mask-radius': '-40%' },
          {
            '--mask-radius': '150%',
            duration: maskDuration,
            ease: 'power2.inOut',
          }
        )
        loopTl.to({}, { duration: maskDelay })
        loopTl.fromTo(
          burstPanel3Ref.current,
          { '--mask-radius': '-40%' },
          {
            '--mask-radius': '150%',
            duration: maskDuration,
            ease: 'power2.inOut',
          }
        )
        loopTl.to({}, { duration: maskDelay })
        loopTl.fromTo(
          burstPanel4Ref.current,
          { '--mask-radius': '-40%' },
          {
            '--mask-radius': '150%',
            duration: maskDuration,
            ease: 'power2.inOut',
          }
        )
        loopTl.to({}, { duration: maskDelay })
        loopTl.set(burstPanel1Ref.current, { '--mask-radius': '-40%' })
        loopTl.set(burstPanel2Ref.current, { '--mask-radius': '-40%' })
        loopTl.set(burstPanel3Ref.current, { '--mask-radius': '-40%' })
        loopTl.set(burstPanel4Ref.current, { '--mask-radius': '-40%' })

        // Overlay reveal (scroll-driven) - pause/resume loop on scroll
        const burstTl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: () => `+=${getBurstScrollDistance()}`,
            scrub: true,
            onUpdate: self => {
              if (self.progress > 0.01) loopTl.pause()
              else loopTl.resume()
            },
          },
        })
        burstTl.fromTo(
          burstOverlayRef.current,
          { '--reveal-radius': '-40%' },
          {
            '--reveal-radius': '150%',
            ease: 'none',
          }
        )
      }

      // Start animation
      {
        gsap.fromTo(
          [headerText.current, decriptionText.current],
          { opacity: 0, translateY: 128 },
          { opacity: 1, translateY: 0, duration: 2 }
        )
        gsap.fromTo(
          downButton.current,
          { opacity: 0, translateY: 128 },
          {
            opacity: 1,
            translateY: 0,
            duration: 1,
            delay: 1,
            onComplete: () => {
              gsap.fromTo(
                downButton.current,
                { opacity: 1 },
                { opacity: 0, scrollTrigger: nearView }
              )
            },
          }
        )
      }

      // Text animation
      gsap.fromTo(
        headerText.current,
        { marginTop: 180 },
        { marginTop: 100, scrollTrigger: normalView }
      )

      // Background scene animation
      {
        // Ground animation
        gsap.fromTo(
          ground3.current,
          { scale: 1 },
          {
            translateY: ground3.current.getBoundingClientRect().height * 2,
            scale: 2,
            scrollTrigger: {
              ...nearView,
              onLeave() {
                hide(ground3.current)
              },
              onEnterBack() {
                show(ground3.current)
              },
            },
          }
        )
        gsap.fromTo(
          [ground1.current, ground2.current],
          { scale: 1 },
          {
            translateX: i =>
              [-ground1.current.getBoundingClientRect().width, 0][i]!,
            translateY: ground2.current.getBoundingClientRect().height * 4,
            scale: 2,
            scrollTrigger: {
              ...farView,
              onLeave() {
                hide(ground1.current)
                hide(ground2.current)
              },
              onEnterBack() {
                show(ground1.current)
                show(ground2.current)
              },
            },
          }
        )

        // Mountain animation
        gsap.fromTo(
          [mountain1.current, mountain2.current, mountain3.current],
          { scale: 1 },
          {
            translateX: i => [2536, 1024, -2536][i]!,
            translateY: ground2.current.getBoundingClientRect().height, // translate same at ground
            scale: i => [3, 2.5, 3][i]!,
            scrollTrigger: {
              ...farView,
              onLeave() {
                hide(mountain1.current)
                hide(mountain2.current)
                hide(mountain3.current)
              },
              onEnterBack() {
                show(mountain1.current)
                show(mountain2.current)
                show(mountain3.current)
              },
            },
          }
        )
        gsap.fromTo(
          [mountain4.current, mountain5.current],
          { scale: 1 },
          {
            translateX: i => [-768, 768][i]!,
            translateY: 200,
            scale: 2,
            scrollTrigger: {
              ...normalView,
              onLeave() {
                hide(mountain4.current)
                hide(mountain5.current)
              },
              onEnterBack() {
                show(mountain4.current)
                show(mountain5.current)
              },
            },
          }
        )

        // Mountain Shadow animation
        gsap.fromTo(
          [leftMountainShadow.current, rightMountainShadow.current],
          { translateX: 0, translateY: 0, scale: 1 },
          {
            translateX: i => [-1440, 1440][i]!,
            translateY: ground2.current.getBoundingClientRect().height * 2,
            scale: 1.5,
            scrollTrigger: farView,
          }
        )

        // Background cloud animation
        gsap.fromTo(
          [whiteCloud1.current, whiteCloud2.current, whiteCloud3.current],
          { opacity: 1, scale: 1, translateY: 0, translateX: 0 },
          {
            opacity: 0,
            scale: 2,
            translateY: () => -(pinRef.current?.offsetHeight || 0),
            translateX: i => {
              const w = pinRef.current?.offsetWidth || 0
              return [-w, w, 0][i]!
            },
            scrollTrigger: nearView,
          }
        )
        gsap.fromTo(
          darkCloud1.current,
          { opacity: 0.5, scale: 1, translateX: 0 },
          { opacity: 0, scale: 2, translateX: -300, scrollTrigger: nearView }
        )
        gsap.fromTo(
          darkCloud2.current,
          { opacity: 0.5, scale: 1, translateX: 0 },
          { opacity: 0, scale: 2, translateX: 300, scrollTrigger: nearView }
        )
      }

      // Sky animation
      {
        gsap.fromTo(
          cloud1.current,
          { scale: 1, translateY: 0 },
          { scale: 1.1, translateY: -200, scrollTrigger: normalView }
        )
        gsap.fromTo(
          cloud2.current,
          { scale: 1, translateY: 0 },
          { scale: 0.95, translateY: -100, scrollTrigger: normalView }
        )
        gsap.fromTo(
          cloud3.current,
          { scale: 0, opacity: 0, translateX: 0, translateY: 0 },
          {
            scale: 0.5,
            opacity: 1,
            translateX: 100,
            translateY: -250,
            scrollTrigger: normalView,
          }
        )
        gsap.fromTo(
          sun.current,
          { scale: 0, translateX: 0, translateY: 0 },
          {
            scale: 1,
            translateX: 100,
            translateY: -300,
            scrollTrigger: normalView,
          }
        )
        gsap.fromTo(
          [cloud4.current, cloud5.current],
          { scale: 0 },
          { scale: 1, scrollTrigger: normalView }
        )
      }

      // Main scene animation
      {
        // golden bridge animation
        gsap.fromTo(
          [goldenBridge.current, goldenBridgeFront.current],
          { translateX: 200, translateY: 200 },
          {
            translateX: 0,
            translateY: 0,
            scrollTrigger: normalView,
          }
        )
        gsap.fromTo(
          [
            leftHand.current,
            leftFinger.current,
            rightHand.current,
            rightFinger.current,
          ],
          { translateY: 400 },
          {
            translateY: 0,
            scrollTrigger: {
              ...nearView,
              start: () =>
                `top+=${Math.floor(getScrollRange() * 0.4) + getBurstScrollDistance()} top`,
              end: () =>
                `top+=${Math.floor(getScrollRange() * 0.8) + getBurstScrollDistance()} top`,
            },
          }
        )
        gsap.fromTo(
          [girl.current],
          { '--tw-scale-x': 50, '--tw-scale-y': 50 },
          {
            '--tw-scale-x': 100,
            '--tw-scale-y': 100,
            scrollTrigger: {
              ...nearView,
              start: () => `top+=${Math.floor(getScrollRange() * 0.4)} top`,
              end: () => `top+=${Math.floor(getScrollRange() * 0.8)} top`,
            },
          }
        )
        gsap.fromTo(
          [girl.current],
          {
            '--tw-translate-x': () =>
              `${-(pinRef.current?.offsetWidth || 0) / 2}px`,
          },
          {
            '--tw-translate-x': '0px',
            ease: 'none',
            scrollTrigger: {
              ...nearView,
              start: () =>
                `top+=${Math.floor(getScrollRange() * 0.4) + getBurstScrollDistance()} top`,
              end: () =>
                `top+=${getScrollRange() + getBurstScrollDistance()} top`,
              onEnter: () => {
                girl.current.style.setProperty('display', 'block')
              },
              onLeaveBack: () => {
                girl.current.style.setProperty('display', 'none')
              },
            },
          }
        )
        gsap.fromTo(
          [girl.current],
          {
            '--tw-translate-y': () =>
              `${(116 / 933) * (goldenBridge.current?.getBoundingClientRect().height || 0)}px`,
          },
          {
            '--tw-translate-y': '0px',
            ease: 'power1.out',
            scrollTrigger: {
              ...nearView,
              start: () =>
                `top+=${Math.floor(getScrollRange() * 0.4) + getBurstScrollDistance()} top`,
              end: () =>
                `top+=${getScrollRange() + getBurstScrollDistance()} top`,
            },
          }
        )
        gsap.fromTo(
          mountain21.current,
          { scaleX: 0, scaleY: 0, translateX: 100 },
          { scaleX: -1, scaleY: 1, translateX: 0, scrollTrigger: normalView }
        )
        gsap.fromTo(
          mountain22.current,
          { scale: 0, translateX: -100 },
          { scale: 1, translateX: 0, scrollTrigger: normalView }
        )
      }
    })

    // Mobile Animation
    mm.add('(max-width: 1279px)', () => {
      const getBurstScrollDistance = () => pinRef.current?.offsetHeight || 0
      const getScrollRange = () => {
        const containerHeight = containerRef.current?.offsetHeight || 0
        const pinHeight = pinRef.current?.offsetHeight || 0
        return containerHeight - pinHeight - 50
      }

      const baseTrigger = {
        trigger: containerRef.current,
        start: () => `top+=${getBurstScrollDistance()} top`,
        scrub: true,
      }
      const farView = {
        ...baseTrigger,
        end: () => `+=${Math.floor(getScrollRange() * 0.8)}`,
      }
      const normalView = {
        ...baseTrigger,
        end: () => `+=${Math.floor(getScrollRange() * 0.4)}`,
      }
      const nearView = {
        ...baseTrigger,
        end: () => `+=${Math.floor(getScrollRange() * 0.6)}`,
      }

      // --- Auto-loop burst images (Mobile) ---
      {
        const loopTl = gsap.timeline({ repeat: -1 })
        loopTl.to({}, { duration: maskDelay })
        loopTl.fromTo(
          burstPanel1Ref.current,
          { '--mask-radius': '-40%' },
          {
            '--mask-radius': '150%',
            duration: maskDuration,
            ease: 'power2.inOut',
          }
        )
        loopTl.to({}, { duration: maskDelay })
        loopTl.fromTo(
          burstPanel2Ref.current,
          { '--mask-radius': '-40%' },
          {
            '--mask-radius': '150%',
            duration: maskDuration,
            ease: 'power2.inOut',
          }
        )
        loopTl.to({}, { duration: maskDelay })
        loopTl.fromTo(
          burstPanel3Ref.current,
          { '--mask-radius': '-40%' },
          {
            '--mask-radius': '150%',
            duration: maskDuration,
            ease: 'power2.inOut',
          }
        )
        loopTl.to({}, { duration: maskDelay })
        loopTl.fromTo(
          burstPanel4Ref.current,
          { '--mask-radius': '-40%' },
          {
            '--mask-radius': '150%',
            duration: maskDuration,
            ease: 'power2.inOut',
          }
        )
        loopTl.to({}, { duration: maskDelay })
        loopTl.set(burstPanel1Ref.current, { '--mask-radius': '-40%' })
        loopTl.set(burstPanel2Ref.current, { '--mask-radius': '-40%' })
        loopTl.set(burstPanel3Ref.current, { '--mask-radius': '-40%' })
        loopTl.set(burstPanel4Ref.current, { '--mask-radius': '-40%' })

        const burstTl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: () => `+=${getBurstScrollDistance()}`,
            scrub: true,
            onUpdate: self => {
              if (self.progress > 0.01) loopTl.pause()
              else loopTl.resume()
            },
          },
        })
        burstTl.fromTo(
          burstOverlayRef.current,
          { '--reveal-radius': '-40%' },
          {
            '--reveal-radius': '150%',
            ease: 'none',
          }
        )
      }

      gsap.set(ground2.current, { y: -75, x: 0 })
      gsap.set(ground1.current, {
        x: 30,
        y: 80,
      })
      gsap.set(goldenBridgeContainer.current, { y: -150 })
      gsap.set(mountain5.current, {
        inset: '-86.32% -82.9% 0% 0%',
        x: -34,
        y: -42,
      })
      gsap.set(mountain4.current, {
        inset: '-191.52% 98.87% -25% -54%',
        x: 165,
        y: -26,
      })
      gsap.set(mountain3.current, {
        x: -19,
        y: -5,
      })
      gsap.set(mountain1.current, {
        inset: '-9.5% -44.3% 0% 0%',
      })
      gsap.set(leftMountainShadow.current, {
        inset: '-138% 0% 0% 0%',
        x: -38,
        y: -88,
      })
      gsap.set(rightMountainShadow.current, {
        inset: '-107.91% 0% 0% 0%',
        x: 288,
        y: -123,
      })

      // Start animation
      {
        gsap.fromTo(
          [headerText.current, decriptionText.current],
          { opacity: 0, translateY: 60 },
          { opacity: 1, translateY: 0, duration: 2 }
        )
        gsap.fromTo(
          downButton.current,
          { opacity: 0, translateY: 60 },
          {
            opacity: 1,
            translateY: 0,
            duration: 1,
            delay: 1,
            onComplete: () => {
              gsap.fromTo(
                downButton.current,
                { opacity: 1 },
                { opacity: 0, scrollTrigger: nearView }
              )
            },
          }
        )
      }

      // Text animation
      gsap.fromTo(
        headerText.current,
        { marginTop: 100 },
        { marginTop: 50, scrollTrigger: normalView }
      )

      // Background scene animation
      {
        // Ground animation
        gsap.fromTo(
          ground3.current,
          { scale: 1 },
          {
            translateY: 120,
            scale: 2,
            scrollTrigger: {
              ...nearView,
              onLeave() {
                hide(ground3.current)
              },
              onEnterBack() {
                show(ground3.current)
              },
            },
          }
        )

        gsap.fromTo(
          [ground1.current, ground2.current],
          { scale: 1 },
          {
            translateX: i =>
              [-ground1.current.getBoundingClientRect().width, 0][i]!,
            translateY: ground2.current.getBoundingClientRect().height * 2,
            scale: 1.5,
            scrollTrigger: {
              ...farView,
              onLeave() {
                hide(ground1.current)
                hide(ground2.current)
              },
              onEnterBack() {
                show(ground1.current)
                show(ground2.current)
              },
            },
          }
        )

        // Mountain animation
        gsap.fromTo(
          [mountain1.current, mountain3.current],
          { scale: 1 },
          {
            translateX: i => [200, -280][i]!,
            translateY: 70,
            scale: 1.5,
            scrollTrigger: farView,
          }
        )
        gsap.fromTo(
          [mountain4.current, mountain5.current],
          { scale: 1 },
          {
            translateX: i => [-100, 100][i]!,
            translateY: 50,
            scale: 1.5,
            scrollTrigger: {
              ...normalView,
              onLeave() {
                hide(mountain4.current)
                hide(mountain5.current)
              },
              onEnterBack() {
                show(mountain4.current)
                show(mountain5.current)
              },
            },
          }
        )

        // Mountain Shadow animation
        gsap.fromTo(
          [leftMountainShadow.current, rightMountainShadow.current],
          { scale: 1 },
          {
            translateX: i => [-150, 550][i]!,
            translateY: 120,
            scale: 1.2,
            scrollTrigger: farView,
          }
        )

        // Background cloud animation
        gsap.fromTo(
          [whiteCloud1.current, whiteCloud2.current, whiteCloud3.current],
          { scale: 1, translateY: 0 },
          {
            scale: 1.2,
            translateY: -50,
            scrollTrigger: normalView,
          }
        )
        gsap.fromTo(
          sun.current,
          { scale: 0, translateX: 0, translateY: 0 },
          {
            scale: 0.8,
            translateX: 30,
            translateY: -50,
            scrollTrigger: normalView,
          }
        )
        gsap.fromTo(
          cloud3.current,
          { scale: 0, opacity: 0, translateX: 0, translateY: 0 },
          {
            scale: 0.3,
            opacity: 1,
            translateX: 50,
            translateY: -50,
            scrollTrigger: normalView,
          }
        )
      }

      // Main scene animation
      {
        // golden bridge animation
        gsap.fromTo(
          [goldenBridge.current, goldenBridgeFront.current],
          { translateX: 0, translateY: 120 },
          {
            translateX: 0,
            translateY: 100,
            scrollTrigger: normalView,
          }
        )
        gsap.fromTo(
          [
            leftHand.current,
            leftFinger.current,
            rightHand.current,
            rightFinger.current,
          ],
          { translateY: 200 },
          {
            translateY: 100,
            scrollTrigger: {
              ...nearView,
              start: () =>
                `top+=${Math.floor(getScrollRange() * 0.4) + getBurstScrollDistance()} top`,
              end: () =>
                `top+=${Math.floor(getScrollRange() * 0.8) + getBurstScrollDistance()} top`,
            },
          }
        )
        gsap.fromTo(
          [girl.current],
          { '--tw-scale-x': 100, '--tw-scale-y': 100 },
          {
            '--tw-scale-x': 150,
            '--tw-scale-y': 150,
            scrollTrigger: {
              ...nearView,
              start: () =>
                `top+=${Math.floor(getScrollRange() * 0.4) + getBurstScrollDistance()} top`,
              end: () =>
                `top+=${Math.floor(getScrollRange() * 0.8) + getBurstScrollDistance()} top`,
            },
          }
        )
        gsap.fromTo(
          [girl.current],
          {
            '--tw-translate-x': () =>
              `${-(pinRef.current?.offsetWidth || 0) / 2}px`,
          },
          {
            '--tw-translate-x': '0px',
            ease: 'none',
            scrollTrigger: {
              ...nearView,
              start: () =>
                `top+=${Math.floor(getScrollRange() * 0.4) + getBurstScrollDistance()} top`,
              end: () =>
                `top+=${getScrollRange() + getBurstScrollDistance()} top`,
              onEnter: () => {
                girl.current.style.setProperty('display', 'block')
              },
              onLeaveBack: () => {
                girl.current.style.setProperty('display', 'none')
              },
            },
          }
        )
        gsap.fromTo(
          [girl.current],
          {
            '--tw-translate-y': () =>
              `${(116 / 200) * (goldenBridge.current?.getBoundingClientRect().height || 0)}px`,
          },
          {
            '--tw-translate-y': '100px',
            ease: 'power1.out',
            scrollTrigger: {
              ...nearView,
              start: () =>
                `top+=${Math.floor(getScrollRange() * 0.4) + getBurstScrollDistance()} top`,
              end: () =>
                `top+=${getScrollRange() + getBurstScrollDistance()} top`,
            },
          }
        )
      }
    })

    // Pin logic (Shared)
    mm.add('(min-width: 0px)', () => {
      gsap.to(pinRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          pin: pinRef.current,
          scrub: true,
        },
      })
    })

    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      ref={containerRef}
      id='intro-section'
      className='w-full relative'
      style={{ height: 'calc(2560px + 100vh)' }}
    >
      <div
        ref={pinRef}
        className='absolute top-0 left-0 w-full h-screen z-20 animate-section'
      >
        <div
          ref={burstOverlayRef}
          className='absolute inset-0 w-full h-full pointer-events-none'
          style={
            {
              zIndex: 40,
              '--reveal-radius': '-40%',
              WebkitMaskImage:
                'radial-gradient(circle at center, transparent calc(var(--reveal-radius) - 20%), black calc(var(--reveal-radius) + 40%))',
              maskImage:
                'radial-gradient(circle at center, transparent calc(var(--reveal-radius) - 20%), black calc(var(--reveal-radius) + 40%))',
            } as React.CSSProperties
          }
        >
          {/* Layer 0 (base): burst-1 */}
          <div className='absolute inset-0 w-full h-full' style={{ zIndex: 0 }}>
            <Image
              src={Burst1}
              alt='Đà Nẵng - Toàn cảnh thành phố'
              fill
              className='object-cover'
              priority
              unoptimized
              draggable={false}
            />
            <div className='absolute inset-0 w-full h-full flex items-end justify-center pb-[3%] pointer-events-none'>
              <div
                style={{
                  background:
                    'linear-gradient(180deg, rgba(93, 126, 152, 0) 0%, rgba(0, 59, 108, 0.36) 41.83%, rgba(0, 59, 108, 0.6) 100%)',
                }}
                className='text-center text-white tracking-[0.2em] rounded-lg max-w-[1000px] w-full lg:py-2.5 py-1.5'
              >
                <p className='text-lg xl:text-4xl font-bold leading-snug'>
                  ダナン進出の、最初の一歩を。
                </p>
                <p className='text-lg xl:text-4xl font-bold leading-snug'>
                  あなたのビジネスを、
                  <br className='lg:hidden' />
                  ダナンで実現させます。
                </p>
              </div>
            </div>
          </div>
          {/* Layer 1: burst-2 */}
          <div
            ref={burstPanel1Ref}
            className='absolute inset-0 w-full h-full'
            style={
              {
                zIndex: 11,
                '--mask-radius': '-40%',
                WebkitMaskImage:
                  'radial-gradient(circle at center, black calc(var(--mask-radius) - 20%), transparent calc(var(--mask-radius) + 40%))',
                maskImage:
                  'radial-gradient(circle at center, black calc(var(--mask-radius) - 20%), transparent calc(var(--mask-radius) + 40%))',
              } as React.CSSProperties
            }
          >
            <Image
              src={Burst2}
              alt='Đà Nẵng - Cầu Rồng'
              fill
              className='object-cover'
              unoptimized
              draggable={false}
            />
            <div className='absolute inset-0 w-full h-full flex items-end justify-center pb-[3%] pointer-events-none'>
              <div
                style={{
                  background:
                    'linear-gradient(180deg, rgba(93, 126, 152, 0) 0%, rgba(0, 59, 108, 0.36) 41.83%, rgba(0, 59, 108, 0.6) 100%)',
                }}
                className='text-center text-white tracking-[0.2em] rounded-lg max-w-[1000px] w-full lg:py-2.5 py-1.5'
              >
                <p className='text-lg xl:text-4xl font-bold leading-snug'>
                  日本とダナンを、つなぐ架け橋に。
                </p>
                <p className='text-lg xl:text-4xl font-bold leading-snug'>
                  信頼できるパートナーと、ともに前へ。
                </p>
              </div>
            </div>
          </div>
          {/* Layer 2: burst-3 */}
          <div
            ref={burstPanel2Ref}
            className='absolute inset-0 w-full h-full'
            style={
              {
                zIndex: 12,
                '--mask-radius': '-40%',
                WebkitMaskImage:
                  'radial-gradient(circle at center, black calc(var(--mask-radius) - 20%), transparent calc(var(--mask-radius) + 40%))',
                maskImage:
                  'radial-gradient(circle at center, black calc(var(--mask-radius) - 20%), transparent calc(var(--mask-radius) + 40%))',
              } as React.CSSProperties
            }
          >
            <Image
              src={Burst3}
              alt='Đà Nẵng - Cầu Vàng'
              fill
              className='object-cover'
              unoptimized
              draggable={false}
            />
            <div className='absolute inset-0 w-full h-full flex items-end justify-center pb-[3%] pointer-events-none'>
              <div
                style={{
                  background:
                    'linear-gradient(180deg, rgba(93, 126, 152, 0) 0%, rgba(0, 59, 108, 0.36) 41.83%, rgba(0, 59, 108, 0.6) 100%)',
                }}
                className='text-center text-white tracking-[0.2em] rounded-lg max-w-[1000px] w-full lg:py-2.5 py-1.5'
              >
                <p className='text-lg xl:text-4xl font-bold leading-snug'>
                  ダナンの未来を、ともに拓く。
                </p>
                <p className='text-lg xl:text-4xl font-bold leading-snug'>
                  複数の専門企業が連携し、
                  <br className='lg:hidden' />
                  進出をトータルサポート。
                </p>
              </div>
            </div>
          </div>
          {/* Layer 3: burst-4 */}
          <div
            ref={burstPanel3Ref}
            className='absolute inset-0 w-full h-full'
            style={
              {
                zIndex: 13,
                '--mask-radius': '-40%',
                WebkitMaskImage:
                  'radial-gradient(circle at center, black calc(var(--mask-radius) - 20%), transparent calc(var(--mask-radius) + 40%))',
                maskImage:
                  'radial-gradient(circle at center, black calc(var(--mask-radius) - 20%), transparent calc(var(--mask-radius) + 40%))',
              } as React.CSSProperties
            }
          >
            <Image
              src={Burst4}
              alt='Đà Nẵng - Biển Mỹ Khê'
              fill
              className='object-cover'
              unoptimized
              draggable={false}
            />
            <div className='absolute inset-0 w-full h-full flex items-end justify-center pb-[3%] pointer-events-none'>
              <div
                style={{
                  background:
                    'linear-gradient(180deg, rgba(93, 126, 152, 0) 0%, rgba(0, 59, 108, 0.36) 41.83%, rgba(0, 59, 108, 0.6) 100%)',
                }}
                className='text-center text-white tracking-[0.2em] rounded-lg max-w-[1000px] w-full lg:py-2.5 py-1.5'
              >
                <p className='text-lg xl:text-4xl font-bold leading-snug'>
                  ダナンの未来を、ともに拓く。
                </p>
                <p className='text-lg xl:text-4xl font-bold leading-snug'>
                  複数の専門企業が連携し、
                  <br className='lg:hidden' />
                  進出をトータルサポート。
                </p>
              </div>
            </div>
          </div>
          {/* Layer 4: burst-1 loop-back (for 4→1 burst transition) */}
          <div
            ref={burstPanel4Ref}
            className='absolute inset-0 w-full h-full'
            style={
              {
                zIndex: 14,
                '--mask-radius': '-40%',
                WebkitMaskImage:
                  'radial-gradient(circle at center, black calc(var(--mask-radius) - 20%), transparent calc(var(--mask-radius) + 40%))',
                maskImage:
                  'radial-gradient(circle at center, black calc(var(--mask-radius) - 20%), transparent calc(var(--mask-radius) + 40%))',
              } as React.CSSProperties
            }
          >
            <Image
              src={Burst1}
              alt='Đà Nẵng - Toàn cảnh thành phố'
              fill
              className='object-cover'
              unoptimized
              draggable={false}
            />
            <div className='absolute inset-0 w-full h-full flex items-end justify-center pb-[3%] pointer-events-none'>
              <div
                style={{
                  background:
                    'linear-gradient(180deg, rgba(93, 126, 152, 0) 0%, rgba(0, 59, 108, 0.36) 41.83%, rgba(0, 59, 108, 0.6) 100%)',
                }}
                className='text-center text-white tracking-[0.2em] rounded-lg max-w-[1000px] w-full lg:py-2.5 py-1.5'
              >
                <p className='text-lg xl:text-4xl font-bold leading-snug'>
                  ダナン進出の、最初の一歩を。
                </p>
                <p className='text-lg xl:text-4xl font-bold leading-snug'>
                  あなたのビジネスを、
                  <br className='lg:hidden' />
                  ダナンで実現させます。
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Background */}
        <div className='absolute left-0 right-0 -bottom-7 xl:bottom-[-247px] pointer-events-none'>
          <Image
            src={HeaderBg}
            alt=''
            className='w-full h-auto object-fill pointer-events-none hidden xl:block'
            draggable={false}
          />
          <Image
            src={HeaderBgMobile}
            alt=''
            className='w-full h-auto object-fill pointer-events-none xl:hidden'
            draggable={false}
          />
        </div>

        <div className='scene-details'>
          <Image
            ref={sun}
            src={Sun}
            alt=''
            width={0}
            height={0}
            style={{ scale: 0 }}
            className='absolute right-[28%] xl:right-[19%] top-[20%] xl:top-[39%] xl:min-w-max w-14'
            unoptimized
            draggable={false}
          />
          <div
            ref={whiteCloud1}
            className='absolute left-[25%] top-[15%] hidden xl:block'
          >
            <CloudComponent
              width={632}
              colorVariant='light'
              backgroundOnly
              horizontallyInverted
            />
          </div>
          <div
            ref={whiteCloud2}
            className='absolute right-[25%] top-[12%] hidden xl:block'
          >
            <CloudComponent
              width={614}
              colorVariant='light'
              backgroundOnly
              horizontallyInverted
            />
          </div>
          <div
            ref={whiteCloud3}
            className='absolute left-[50%] top-[40%] hidden xl:block'
          >
            <CloudComponent width={812} colorVariant='light' backgroundOnly />
          </div>

          <div
            ref={darkCloud1}
            style={{ opacity: 0.5 }}
            className='absolute left-[10%] top-[60%] xl:top-[35%]'
          >
            <CloudComponent
              responsiveWidth='w-[98px]'
              width={239}
              colorVariant='dark'
              backgroundOnly
            />
          </div>
          <div
            ref={darkCloud2}
            style={{ opacity: 0.5 }}
            className='absolute right-[15%] top-[60%] xl:top-[35%] z-1'
          >
            <CloudComponent
              responsiveWidth='w-[122px]'
              width={239}
              colorVariant='dark'
              backgroundOnly
            />
          </div>

          <div
            ref={cloud1}
            className='absolute left-[15%] top-[65%] xl:top-[45%] z-1'
          >
            <CloudComponent
              responsiveWidth='w-[130px]'
              width={391}
              colorVariant='normal'
              borderColorVariant='normal'
              horizontallyInverted
            />
          </div>
          <div
            ref={cloud2}
            className='absolute right-[20%] top-[64%] xl:top-[40%] z-1 w'
          >
            <CloudComponent
              responsiveWidth='w-[185px]'
              width={365}
              colorVariant='normal'
              borderColorVariant='normal'
            />
          </div>
          <div
            ref={cloud3}
            style={{ scale: 0 }}
            className='absolute xl:right-[20%] xl:top-[40%] top-[23%] right-[31%]'
          >
            <CloudComponent
              width={365}
              colorVariant='normal'
              borderColorVariant='normal'
            />
          </div>
        </div>

        {/*  Golden bridge */}
        <div
          ref={goldenBridgeContainer}
          // style={{ translate: '0 200px' }}
          className='golden-bridge absolute w-full bottom-0 flex flex-col xl:translate-y-[200px]'
        >
          <div
            ref={mountain21}
            className='absolute'
            style={{
              ...toPercentage(33.226, 11.79, -13.02, 69.586),
              scale: '0 0',
            }}
          >
            {createFillImage(Mountain)}
          </div>
          <div
            ref={mountain22}
            className='absolute'
            style={{
              ...toPercentage(20.84, 13.535, 53.91, -5.75),
              scale: 0,
            }}
          >
            {createFillImage(Mountain)}
          </div>

          <div
            ref={leftHand}
            className='absolute'
            style={{
              ...toPercentage(8.36, 11.32, 5.366, 51.054),
              translate: '0 400px',
            }}
          >
            {createFillImage(LeftHand)}
          </div>
          <div
            ref={rightHand}
            className='absolute'
            style={{
              ...toPercentage(11.96, 7.72, 50.98, 5.44),
              translate: '0 400px',
            }}
          >
            {createFillImage(RightHand)}
          </div>

          <div
            ref={cloud4}
            style={{ scale: 0, bottom: '75%', left: '20%' }}
            className='absolute'
          >
            <CloudComponent
              width={217}
              colorVariant='normal'
              borderColorVariant='normal'
            />
          </div>
          <div
            ref={cloud5}
            style={{ scale: 0, bottom: '80%', right: '30%' }}
            className='absolute'
          >
            <CloudComponent
              width={217}
              colorVariant='normal'
              borderColorVariant='normal'
            />
          </div>

          <Image
            ref={goldenBridge}
            src={GoldenBridge}
            alt='Golden Bridge'
            style={{ translate: '200px 200px' }}
            className='relative w-full'
            unoptimized
            draggable={false}
          />
          <div
            ref={girl}
            className='absolute translate-0 scale-50 origin-bottom'
            style={{
              ...toPercentage(23.365, 60.56, 46.91, 47.86),
              display: 'none',
            }}
          >
            {createFillImage(VietnameseGirl)}
          </div>
          <div
            ref={goldenBridgeFront}
            style={{ translate: '200px 200px' }}
            className='absolute inset-0'
          >
            {createFillImage(GoldenBridgeFront)}
          </div>

          <div
            ref={leftFinger}
            className='absolute'
            style={{
              ...toPercentage(28.48, 14.19, 17.59, 60.634),
              translate: '0 400px',
            }}
          >
            {createFillImage(LeftFinger)}
          </div>
          <div
            ref={rightFinger}
            className='absolute'
            style={{
              ...toPercentage(32.13, 19.79, 64.09, 17.665),
              translate: '0 400px',
            }}
          >
            {createFillImage(RightFinger)}
          </div>
        </div>

        {/* front scene */}
        <div className='front-scene absolute w-full bottom-0'>
          <div
            ref={leftMountainShadow}
            className='absolute w-fit'
            style={{
              ...toPercentage(-367, 0, 0, 0),
              translate: '0 3px',
            }}
          >
            {createFillImage(LeftMountainShadow)}
          </div>
          <div
            ref={rightMountainShadow}
            className='absolute w-fit'
            style={{
              ...toPercentage(-414.91, 0, 67, 0),
              translate: '0 3px',
            }}
          >
            {createFillImage(RightMountainShadow)}
          </div>

          {/* 3 back mountains */}
          <div
            ref={mountain1}
            className='absolute'
            style={{
              ...toPercentage(-177.5, 0, 0, -44.3),
              translate: '0 -121px',
            }}
          >
            {createFillImage(Mountain)}
          </div>
          <Image
            ref={mountain2}
            src={Mountain}
            alt=''
            width={462}
            className='absolute right-[17px] bottom-[143px] !hidden xl:block'
          />
          <div
            ref={mountain3}
            className='absolute'
            style={{
              ...toPercentage(-171.5, 0, 0, 45.5),
              translate: '0 -113px',
            }}
          >
            {createFillImage(Mountain, 'rotate-y-180')}
          </div>
          {/* back ground */}
          <div
            ref={ground2}
            className='absolute'
            style={{
              ...toPercentage(0, -58, 0, 0),
              translate: '0 -68px',
            }}
          >
            {createFillImage(isDesktop ? Ground2 : Ground2Mobile)}
          </div>
          <div
            ref={ground1}
            className='absolute'
            style={{
              ...toPercentage(-131.67, 0, 0, 0),
            }}
          >
            {createFillImage(Ground1, '!w-fit')}
          </div>
          {/* 2 front mountains */}
          {/* <Image
            src={Mountain}
            alt=''
            width={717}
            className='absolute rotate-y-180 left-[-255px] bottom-[23px]'
          /> */}
          <div
            ref={mountain4}
            className='absolute'
            style={{
              ...toPercentage(-236.52, 0, -44, 44.87),
              translate: '0 -25px',
            }}
          >
            {createFillImage(Mountain, 'rotate-y-180')}
          </div>
          <div
            ref={mountain5}
            className='absolute'
            style={{
              ...toPercentage(-202.32, 0, 0, -79.9),
              translate: '0 -41px',
            }}
          >
            {createFillImage(Mountain)}
          </div>
          {/* front ground */}
          <Image
            ref={ground3}
            src={isDesktop ? Ground3 : Ground3Mobile}
            alt=''
            unoptimized
            loading='eager'
            draggable={false}
          />
          {/* <Image
            ref={ground3}
            src={Ground3Mobile}
            alt=''
            className='md:hidden'
            unoptimized
            loading='eager'
            draggable={false}
          /> */}
        </div>

        {/* Text */}
        <div className='relative flex flex-col text-center items-center mt-[230px] xl:mt-0'>
          <div
            ref={headerText}
            // style={{ marginTop: 297, opacity: 0 }}
            className='font-bold text-4xl xl:text-[64px]/[146%] text-app-red'
          >
            <p className='relative'>
              <span className='absolute shadow-title-red default-font left-0'>
                ダナン（ベトナム） <br />
                進出サポートデスク
              </span>
              <span className='relative default-font'>
                ダナン（ベトナム）
                <br />
                進出サポートデスク
              </span>
            </p>
          </div>
          <div
            ref={decriptionText}
            style={{ opacity: 0 }}
            className='mt-5 font-bold text-base xl:text-[24px]/[146%] text-app-black'
          >
            <p className='relative'>
              <span className='absolute shadow-title left-0'>
                法律・会計・人事・物流・金融・IT・Webマーケティング{' '}
                <br className='lg:hidden' />
                分野において
              </span>
              <span className='relative'>
                法律・会計・人事・物流・金融・IT・Webマーケティング{' '}
                <br className='lg:hidden' />
                分野において
              </span>
            </p>
            <p className='relative'>
              <span className='absolute shadow-title'>
                日本企業様のダナン進出をご支援します
              </span>
              <span className='relative'>
                日本企業様のダナン進出をご支援します
              </span>
            </p>
          </div>
          <div
            ref={downButton}
            style={{ opacity: 0 }}
            className='mt-[60px] w-[60px] h-[60px] xl:w-[90px] xl:h-[90px] flex justify-center items-center border-[1px] border-app-black rounded-full'
          >
            <DownBlack />
          </div>
        </div>
      </div>
    </div>
  )
}

/** Shorthand to create <code>&lt;Image src={src} alt='' className='w-full h-full object-fill' /&gt;</code> */
function createFillImage(src: ImageProps['src'], customClassName?: string) {
  return (
    <Image
      src={src}
      alt=''
      className={`w-full h-full object-fill ${customClassName ?? ''}`}
      unoptimized
      draggable={false}
    />
  )
}

function toPercentage(
  top: number,
  bottom: number,
  left: number,
  right: number
): CSSProperties {
  return {
    top: top + '%',
    bottom: bottom + '%',
    left: left + '%',
    right: right + '%',
  }
}

function hide<T extends HTMLElement>(ele: T) {
  ele.style.setProperty('display', 'none')
}

function show<T extends HTMLElement>(ele: T) {
  ele.style.setProperty('display', 'block')
}
