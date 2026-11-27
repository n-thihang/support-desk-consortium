'use client'

import { Html } from '@react-three/drei'
import { MapMarker as MapMarkerType } from '../../_constants/map-markers'
import { useMapContext } from './map-context'
import Link from 'next/link'
import { memo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

interface MapMarkerProps {
  marker: MapMarkerType
}

const MapMarker = memo(({ marker }: MapMarkerProps) => {
  const { selectedMarkerId, setSelectedMarkerId } = useMapContext()
  const isSelected = selectedMarkerId === marker.id

  const groupRef = useRef<THREE.Group>(null)
  const { camera } = useThree()

  useFrame(() => {
    if (groupRef.current) {
      const worldPosition = new THREE.Vector3()
      groupRef.current.getWorldPosition(worldPosition)
      const distance = camera.position.distanceTo(worldPosition)
      const desiredScale = distance * 0.0015 + 0.06
      groupRef.current.scale.set(desiredScale, desiredScale, desiredScale)
    }
  })

  return (
    <group
      ref={groupRef}
      position={[marker.position[0], marker.position[1], marker.position[2]]}
    >
      <Html center transform>
        <button
          className='relative group cursor-pointer map-marker-container'
          onClick={() => {
            // e.stopPropagation()
            setSelectedMarkerId(isSelected ? null : marker.id)
          }}
          onPointerEnter={e => {
            if (e.pointerType !== 'mouse') return
            setSelectedMarkerId(marker.id)
          }}
          onPointerLeave={e => {
            if (e.pointerType !== 'mouse') return
            setSelectedMarkerId(null)
          }}
          // Forward wheel to window to prevent Drei <Html> from stopping scroll
          onWheel={e => {
            window.scrollBy({
              top: e.deltaY,
              left: e.deltaX,
              behavior: 'instant',
            })
          }}
          // title={marker.label}
        >
          {/* Core marker */}
          <Link
            href={marker.mapLink}
            target='_blank'
            onClick={e => {
              if (!isSelected) {
                const isTouch = window.matchMedia(
                  '(hover: none) and (pointer: coarse)'
                ).matches
                if (isTouch) {
                  e.preventDefault()
                }
              }
            }}
          >
            <div
              className={`w-16 h-16 rounded-full border-2 border-white shadow-md transition-all duration-300 opacity-0 ${
                isSelected ? 'bg-blue-600' : 'bg-red-500'
              }`}
            />
          </Link>

          {/* Label on hover */}
          {/* <div className='absolute top-4/5 left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-[#FCEED2] text-xs font-bold text-gray-800 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none'>
          {marker.label}
        </div> */}
        </button>
      </Html>
    </group>
  )
})
MapMarker.displayName = 'MapMarker'

export default MapMarker
