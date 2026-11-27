'use client'
import { useLoader, useThree } from '@react-three/fiber'
import { forwardRef } from 'react'
import { Environment } from '@react-three/drei'
import { DoubleSide, Group, TextureLoader } from 'three'
const FloatingMap = forwardRef<Group>((props, ref) => {
  return (
    <group ref={ref} {...props}>
      <MapPlane />
      {/* <DanangMap /> */}
      {/* <OrbitControls /> */}
      {/* <primitive object={new THREE.AxesHelper(2)} /> */}

      <Environment files='/hdr/lobby.hdr' environmentIntensity={1.5} />
    </group>
  )
})

FloatingMap.displayName = 'FloatingMap'

export default FloatingMap

function MapPlane() {
  const tex = useLoader(TextureLoader, '/assets/svgs/Map.svg')
  const { viewport } = useThree()
  const ar = tex.image ? tex.image.width / tex.image.height : 1

  // Make the map smaller and more manageable
  const h = Math.min(viewport.height * 0.4, viewport.width * 0.4)
  const w = h * ar

  return (
    <mesh position={[0, 0, 0]}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial
        map={tex}
        side={DoubleSide}
        transparent
        toneMapped={false}
      />
    </mesh>
  )
}
