'use client'

import gsap from 'gsap'
import { useEffect, useRef } from 'react'

type Props = {
  /** open status */
  open: boolean
  /** animation duration in s */
  duration?: number
  className?: string
  color?: string
}

export default function Menu(props: Props) {
  const { open, duration = 0.4, className, color } = props

  const line1Ref = useRef(null as unknown as SVGLineElement)
  const line2Ref = useRef(null as unknown as SVGLineElement)
  const line3Ref = useRef(null as unknown as SVGLineElement)

  const progress = useRef(open ? 1 : 0)

  const tweenRef = useRef(null as unknown as gsap.core.Tween)

  useEffect(() => {
    if (!tweenRef.current) {
      tweenRef.current = gsap.fromTo(
        progress,
        { current: 0 },
        {
          current: 1,
          duration,
          ease: 'none',
          onUpdate() {
            const _progress = progress.current

            const _y1 = transform(_progress, [0, 1], [rect.y1_5, rect.y1])
            _set(line2Ref.current, 'y1', _y1)

            let _y2 = transform(_progress, [0, 1], [rect.y1, rect.y2])
            _set(line1Ref.current, 'y2', _y2)
            _y2 = transform(_progress, [0, 1], [rect.y1_5, rect.y2])
            _set(line2Ref.current, 'y2', _y2)
            _y2 = transform(_progress, [0, 1], [rect.y2, rect.y1])
            _set(line3Ref.current, 'y2', _y2)

            const _x1 = transform(_progress, [0, 1], [rect.x1, rect.y1])
            _set(line1Ref.current, 'x1', _x1)
            _set(line2Ref.current, 'x1', _x1)
            _set(line3Ref.current, 'x1', _x1)

            const _x2 = transform(_progress, [0, 1], [rect.x2, rect.y2])
            _set(line1Ref.current, 'x2', _x2)
            _set(line2Ref.current, 'x2', _x2)
            _set(line3Ref.current, 'x2', _x2)
          },
        }
      )
      tweenRef.current.pause()
    }

    if (open) {
      tweenRef.current.play()
    } else {
      tweenRef.current.reverse()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  return (
    <svg
      width='36'
      height='36'
      viewBox='0 0 36 36'
      fill='none'
      stroke={color}
      strokeWidth='3'
      strokeLinecap='round'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <line ref={line1Ref} x1='4' y1='8' x2='32' y2='8' />
      <line ref={line2Ref} x1='4' y1='18' x2='32' y2='18' />
      <line ref={line3Ref} x1='4' y1='28' x2='32' y2='28' />
    </svg>
  )
}

const _formatter = Intl.NumberFormat('en-US', { maximumFractionDigits: 1 })

function _set(
  line: SVGLineElement,
  att: 'x1' | 'x2' | 'y1' | 'y2',
  val: number
) {
  line.setAttribute(att, _formatter.format(val))
}

function transform(
  val: number,
  progressRange: [number, number],
  valRange: [number, number]
) {
  const percent =
    (val - progressRange[0]) / (progressRange[1] - progressRange[0])
  return valRange[0] + percent * (valRange[1] - valRange[0])
}

const rect = {
  x1: 4,
  y1: 8,
  x2: 32,
  y2: 28,

  get y1_5() {
    return (this.y2 + this.y1) / 2
  },
}
