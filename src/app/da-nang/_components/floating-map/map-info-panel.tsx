'use client'

import { useEffect, useRef } from 'react'
import { useMapContext } from './map-context'
import Link from 'next/link'
import LocationIcon from '../location-icon/location-icon'
import { MAP_MARKERS } from '../../_constants/map-markers'

const MapInfoPanel = () => {
  const { selectedMarkerId, setSelectedMarkerId } = useMapContext()
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!selectedMarkerId) return

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node)
      ) {
        setSelectedMarkerId(null)
      }
    }

    const handleScroll = () => {
      setSelectedMarkerId(null)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [selectedMarkerId, setSelectedMarkerId])

  // Keep panel mounted but hide it visually to prevent heavy DOM mutations during map scroll
  const lastValidInfoRef = useRef(MAP_MARKERS[0])

  let info = MAP_MARKERS.find(c => c.id === selectedMarkerId)
  if (info) {
    lastValidInfoRef.current = info
  } else {
    info = lastValidInfoRef.current
  }

  const isVisible =
    !!selectedMarkerId && !!MAP_MARKERS.find(c => c.id === selectedMarkerId)

  return (
    <div
      className={`fixed top-4/5 xl:top-1/2 right-8 -translate-y-1/2 z-50 w-full max-w-sm transition-all duration-300 ${
        isVisible
          ? 'opacity-100 pointer-events-auto translate-x-0'
          : 'opacity-0 pointer-events-none translate-x-8'
      }`}
      style={{ visibility: isVisible ? 'visible' : 'hidden' }}
    >
      <Link href={info?.mapLink || '#'} target='_blank'>
        <div ref={panelRef}>
          <div className='relative outline-[#66C61C] outline-4  bg-white p-5 rounded-[30px] flex flex-col gap-6 max-w-[500px] overflow-hidden '>
            <div className='flex flex-col gap-3'>
              <div className='flex items-center text-app-dark-blue font-extrabold text-lg border-b border-app-dark-blue pb-2'>
                <span>{info?.label}</span>
              </div>
              <div className='flex items-start gap-2 mt-2'>
                <div className='mt-1 flex-shrink-0'>
                  <LocationIcon />
                </div>
                <div className='text-app-dark-blue font-bold text-sm'>
                  {info?.location}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default MapInfoPanel
