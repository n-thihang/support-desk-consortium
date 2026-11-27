'use client'
import { useLoader, useThree } from '@react-three/fiber'
import { forwardRef, useEffect, memo, useRef } from 'react'
import { DoubleSide, Group, LinearFilter, TextureLoader } from 'three'
import { MAP_MARKERS } from '../../_constants/map-markers'
import MapMarker from './map-marker'

const FloatingMap = forwardRef<Group>((props, ref) => {
  return (
    <group ref={ref} {...props}>
      <MapPlane />
      {MAP_MARKERS.map(marker => (
        <MapMarker key={marker.id} marker={marker} />
      ))}
      {/* <DanangMap /> */}
      {/* <OrbitControls /> */}
      {/* <primitive object={new THREE.AxesHelper(2)} /> */}

      {/* <Environment files='/hdr/lobby.hdr' environmentIntensity={1.5} /> */}
    </group>
  )
})

FloatingMap.displayName = 'FloatingMap'

export default FloatingMap

const MapPlane = memo(() => {
  const tex = useLoader(TextureLoader, '/assets/svgs/Map-4-3-26.png')
  const { viewport, gl, invalidate } = useThree()
  const ar = tex.image ? tex.image.width / tex.image.height : 1

  // Store initial size to prevent changes on resize/HMR
  const initialSizeRef = useRef<{ w: number; h: number } | null>(null)

  if (!initialSizeRef.current && viewport.width > 0 && viewport.height > 0) {
    const h = Math.min(viewport.height * 0.4, viewport.width * 0.4)
    initialSizeRef.current = { w: h * ar, h }
  }

  const w = 1.2
  const h = 1.07

  // const w = initialSizeRef.current?.w ?? 1
  // const h = initialSizeRef.current?.h ?? 1

  // Optimize texture for performance (reduce operations on large textures)
  useEffect(() => {
    if (tex) {
      // Use moderate anisotropic filtering (balance quality/performance)
      tex.anisotropy = Math.min(4, gl.capabilities.getMaxAnisotropy())

      // Use linear filtering for smoother scaling
      tex.minFilter = LinearFilter
      tex.magFilter = LinearFilter

      // Disable mipmaps for large textures (expensive to generate)
      tex.generateMipmaps = false
      tex.needsUpdate = true
    }
  }, [tex, gl])

  useEffect(() => {
    invalidate()
  }, [w, h, invalidate])

  return (
    <mesh position={[0, 0, 0]}>
      <planeGeometry key={`${w}-${h}`} args={[w, h]} />
      <meshBasicMaterial
        map={tex}
        side={DoubleSide}
        transparent
        toneMapped={false}
      />
    </mesh>
  )
})

MapPlane.displayName = 'MapPlane'
