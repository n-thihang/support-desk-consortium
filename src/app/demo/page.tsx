'use client'

import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const SECTION_DATA = [
  {
    id: 1,
    title: 'A New Standard of Living',
    subtitle: 'Nơi chuẩn mực bắt đầu',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Live with Style',
    subtitle: 'Phong cách sống khác biệt',
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Live Uncompromised',
    subtitle: 'Không thỏa hiệp với sự tầm thường',
    img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Timeless Elegance',
    subtitle: 'Vẻ đẹp vượt thời gian',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
  },
]

export default function DemoPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const sectionsRefs = useRef<(HTMLDivElement | null)[]>([])

  useGSAP(
    () => {
      const animatedPanels = sectionsRefs.current.slice(1)

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: `+=${animatedPanels.length * 100}%`,
          scrub: true,
          pin: true,
        },
      })

      animatedPanels.forEach(panel => {
        if (!panel) return
        tl.to(panel, {
          '--mask-radius': '150%',
          ease: 'none',
        })
      })
    },
    { scope: containerRef }
  )

  return (
    <div className='relative w-full bg-zinc-950 font-sans'>
      {/* <section className='h-screen flex flex-col items-center justify-center text-white'>
        <h1 className='text-4xl md:text-5xl font-light mb-4'>
          Demo 11Tanjung (Cải tiến)
        </h1>
        <p className='text-zinc-600 text-lg'>
          Cuộn chuột xuống phía dưới nhé ↓
        </p>
      </section> */}

      <section
        ref={containerRef}
        className='h-[100vh] w-full relative overflow-hidden bg-zinc-900 border-y border-zinc-800'
      >
        {SECTION_DATA.map((section, index) => {
          const isBaseLayer = index === 0

          return (
            <div
              key={section.id}
              ref={el => {
                sectionsRefs.current[index] = el
              }}
              className='absolute inset-0 w-full h-full flex flex-col items-center justify-center text-white bg-zinc-900'
              style={
                isBaseLayer
                  ? { zIndex: index }
                  : ({
                      zIndex: index + 10,
                      '--mask-radius': '-40%',
                      WebkitMaskImage:
                        'radial-gradient(circle at center, black calc(var(--mask-radius) - 20%), transparent calc(var(--mask-radius) + 40%))',
                      maskImage:
                        'radial-gradient(circle at center, black calc(var(--mask-radius) - 20%), transparent calc(var(--mask-radius) + 40%))',
                    } as React.CSSProperties)
              }
            >
              <Image
                src={section.img}
                alt={section.title}
                className='absolute inset-0 w-full h-full object-cover'
              />

              <div className='relative z-10 text-center px-4'>
                {/* <h2 className='text-5xl md:text-7xl font-semibold tracking-tighter mb-6 drop-shadow-lg'>
                  {section.title}
                </h2>
                <p className='text-xl md:text-2xl opacity-100 max-w-lg mx-auto font-light drop-shadow-md'>
                  {section.subtitle}
                </p> */}
              </div>
            </div>
          )
        })}
      </section>
    </div>
  )
}
