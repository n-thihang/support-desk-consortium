'use client'

import gsap from 'gsap'
import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'

import useElementRef from '@/hooks/useElementRef'
import Wave1 from '@assets/images/wave-1.png'
import Wave2 from '@assets/images/wave-2.png'
import Wave3 from '@assets/images/wave-3.png'
import Wave4 from '@assets/images/wave-4.png'

type Props = {
  height?: number
  /** default is 5 */
  numberOfWave?: number
  constSetup?: Omit<WaveProps, 'containerHeight'>[]
  className?: string
}

type WaveVariants = 0 | 1 | 2 | 3

/** A component that creates wave animation. */
export default function WaveEffect(props: Props) {
  const { height, numberOfWave = 5, constSetup, className } = props

  const [initial, setInitial] = useState(false)
  useEffect(() => setInitial(true), [])

  const waves = useMemo(() => {
    if (!initial) return []
    const waves = []
    for (let i = 0; i < numberOfWave; ++i) {
      const setup: Partial<WaveProps> = (constSetup && constSetup[i]) ?? {}

      const variant =
        setup.variant ?? (Math.floor(Math.random() * 4) as WaveVariants)
      const { width, x, y } = setup

      waves.push(
        <Wave
          variant={variant}
          width={width}
          x={x}
          y={y}
          containerHeight={height ?? 0}
        />
      )
    }
    return waves
  }, [initial, numberOfWave, constSetup, height])

  return (
    <div style={{ height }} className={`w-full ${className}`}>
      <div className='w-full h-full relative'>{...waves}</div>
    </div>
  )
}

type WaveProps = {
  variant: WaveVariants
  /** the size, if not provider, the component will random in range (0.6, 1.0)*defaultSize */
  width?: number | undefined
  /** absolute x-position, if not provider, the component will random */
  x?: number | undefined
  /** absolute y-position, if not provider, the component will random */
  y?: number | undefined
  containerHeight: number
}

function Wave(props: WaveProps) {
  const { variant, width, x, y, containerHeight } = props
  const ref = useElementRef<HTMLImageElement>()

  const [repeat, setRepeat] = useState(0)

  const [isMobile, setIsMobile] = useState(false)
  const [animationDuration] = useState(() => 8 + Math.random() * 7) // Random duration between 8-15s
  const [animationDelay] = useState(() => Math.random() * -10) // Random delay between 0 and -10s

  useEffect(() => {
    const checkMobile = window.matchMedia('(max-width: 768px)').matches
    setIsMobile(checkMobile)

    if (checkMobile) return // Skip GSAP animation on mobile

    const tl = createAnimation(
      ref.current,
      Math.floor((4 + Math.random() * 4) * 1.25)
    )
    tl.eventCallback('onComplete', () => setRepeat(prev => prev + 1))

    return () => {
      tl.clear()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [repeat])

  const src = constant.imgs[variant]
  const [variantWidth, variantHeight] = constant.sizes[variant]
  const _width = width ?? Math.floor((0.6 + Math.random() * 0.4) * variantWidth)
  const _x = typeof x === 'number' ? `${x}px` : `${Math.random() * 80}%`
  const _height = (_width * variantHeight) / variantWidth
  const _y =
    typeof y === 'number'
      ? `${y}px`
      : `${Math.floor(Math.random() * (containerHeight - _height))}px`

  return (
    <Image
      ref={ref}
      src={src}
      alt=''
      width={_width}
      style={{
        left: _x,
        top: _y,
        ...(isMobile &&
          ({
            '--duration': `${animationDuration}s`,
            '--delay': `${animationDelay}s`,
          } as React.CSSProperties)),
      }}
      draggable={false}
      className={`absolute translate-0 opacity-100 xl:opacity-0 scale-[var(--tw-scale)_var(--tw-scale)] ${isMobile ? 'drifting-animation' : ''}`}
    />
  )
}

const constant = {
  imgs: [Wave1, Wave2, Wave3, Wave4] as const,
  sizes: [
    [670, 175],
    [370, 178],
    [412, 163],
    [393, 120],
  ] as const,
}

function createAnimation(ele: HTMLImageElement, duration: number) {
  const tl = gsap.timeline()

  tl.fromTo(
    ele,
    { opacity: 0 },
    { opacity: 1, duration: duration * 0.3, ease: 'none' },
    0
  )
  tl.to(
    ele,
    { opacity: 0, duration: duration * 0.2, ease: 'none' },
    duration * 0.8
  )

  tl.fromTo(
    ele,
    { '--tw-translate-x': '-50%' },
    { '--tw-translate-x': '50%', duration: duration, ease: 'none' },
    0
  )

  tl.fromTo(
    ele,
    { '--tw-scale': '0%', '--tw-translate-y': '50%' },
    {
      '--tw-scale': '100%',
      '--tw-translate-y': '0%',
      duration: duration * 0.3,
      ease: 'power2.inOut',
    },
    0
  )
  tl.to(
    ele,
    {
      '--tw-scale': '70%',
      '--tw-translate-y': '15%',
      duration: duration * 0.2,
      ease: 'power2.inOut',
    },
    duration * 0.3
  )
  tl.to(
    ele,
    {
      '--tw-scale': '100%',
      '--tw-translate-y': '0%',
      duration: duration * 0.3,
      ease: 'power2.inOut',
    },
    duration * 0.5
  )
  tl.to(
    ele,
    {
      '--tw-scale': '60%',
      '--tw-translate-y': '20%',
      duration: duration * 0.2,
      ease: 'power2.inOut',
    },
    duration * 0.8
  )

  return tl
}
