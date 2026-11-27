'use client'

import { useControls, button } from 'leva'
import { useThree } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import * as THREE from 'three'
import { Line } from '@react-three/drei'

interface CameraPoint {
  pc: THREE.Vector3
  mobZ: number
  mobXOffset?: number
  mobYOffset?: number
}

interface CameraDebugProps {
  cameraPoints: CameraPoint[]
  //   desktopCurve: THREE.CatmullRomCurve3
  mobileCurve: THREE.CatmullRomCurve3
  onDebugModeChange?: (enabled: boolean) => void
}

const CameraDebug = ({
  cameraPoints,
  mobileCurve,
  onDebugModeChange,
}: CameraDebugProps) => {
  const { camera } = useThree()
  const [debugMode, setDebugMode] = useState(false)

  const total = cameraPoints.length - 1

  // Debug mode control
  useControls('🔧 Mode', {
    editMode: {
      value: false,
      label: 'Mobile Debug',
      onChange: (v: boolean) => {
        setDebugMode(v)
        onDebugModeChange?.(v)
      },
    },
  })

  // Mobile-focused controls
  const [values, set] = useControls('📱 Mobile Adjustments', () => ({
    pointIndex: {
      value: 0,
      min: 0,
      max: total,
      step: 1,
      label: 'Point',
    },
    mobZ: { value: 0.5, min: 0.1, max: 3, step: 0.01, label: 'Z (Zoom)' },
    mobXOffset: {
      value: 0,
      min: -0.5,
      max: 0.5,
      step: 0.01,
      label: 'X Offset (←→)',
    },
    mobYOffset: {
      value: 0,
      min: -0.5,
      max: 0.5,
      step: 0.01,
      label: 'Y Offset (↑↓)',
    },
  }))

  // Actions
  useControls('📋 Actions', {
    'Copy Mobile Config': button(() => {
      //   const point = cameraPoints[values.pointIndex]
      //       const output = `// Point ${values.pointIndex}
      // {
      //   pc: new THREE.Vector3(${point?.pc.x ?? 0}, ${point?.pc.y ?? 0}, ${point?.pc.z ?? 0}),
      //   mobZ: ${values.mobZ},
      //   mobXOffset: ${values.mobXOffset},
      //   mobYOffset: ${values.mobYOffset},
      // },`
      //   console.log('📋 Mobile Config:')
      //   console.log(output)
      //   navigator.clipboard?.writeText(output).then(() => {
      //     console.log('✅ Copied!')
      //   })
    }),
    'Copy Only Offsets': button(() => {
      const output = `mobZ: ${values.mobZ},
mobXOffset: ${values.mobXOffset},
mobYOffset: ${values.mobYOffset},`
      //   console.log('📋 Offsets:')
      //   console.log(output)
      navigator.clipboard?.writeText(output)
    }),
    'Log Current Camera': button(() => {
      //   console.log('📍 Current camera position:')
      //   console.log(`x: ${camera.position.x}`)
      //   console.log(`y: ${camera.position.y}`)
      //   console.log(`z: ${camera.position.z}`)
    }),
  })

  // Load point data when index changes
  useEffect(() => {
    const point = cameraPoints[values.pointIndex]
    if (point) {
      set({
        mobZ: point.mobZ,
        mobXOffset: point.mobXOffset ?? 0,
        mobYOffset: point.mobYOffset ?? 0,
      })
    }
  }, [values.pointIndex, cameraPoints, set])

  // Update camera - USE SAME CALCULATION AS ANIMATION!
  useEffect(() => {
    if (!debugMode) return

    // Calculate t value (same as scroll animation)
    const t = values.pointIndex / total

    // Build a TEMPORARY curve with the NEW mobZ value to preview
    // Because mobileCurve is built with original mobZ values
    const tempPoints = cameraPoints.map((p, i) => {
      if (i === values.pointIndex) {
        // Use the new mobZ from slider
        return new THREE.Vector3(p.pc.x, p.pc.y, values.mobZ)
      }
      return new THREE.Vector3(p.pc.x, p.pc.y, p.mobZ)
    })

    const tempCurve = new THREE.CatmullRomCurve3(
      tempPoints,
      false,
      'catmullrom',
      0.5
    )

    // Get position from curve (same as animation)
    const pos = tempCurve.getPoint(t)

    // Add offsets (same as animation)
    pos.x += values.mobXOffset
    pos.y += values.mobYOffset

    camera.position.copy(pos)
  }, [
    debugMode,
    values.pointIndex,
    values.mobZ,
    values.mobXOffset,
    values.mobYOffset,
    camera,
    cameraPoints,
    total,
  ])

  return (
    <>
      {/* Show curve when in debug mode */}
      {debugMode && (
        <>
          <Line
            points={mobileCurve.getPoints(100)}
            color='cyan'
            lineWidth={2}
          />
          {/* Show original point positions on mobile curve */}
          {cameraPoints.map((p, i) => {
            const t = i / total
            const curvePos = mobileCurve.getPoint(t)
            return (
              <mesh
                key={i}
                position={[
                  curvePos.x + (p.mobXOffset ?? 0),
                  curvePos.y + (p.mobYOffset ?? 0),
                  curvePos.z,
                ]}
              >
                <sphereGeometry args={[0.015, 8, 8]} />
                <meshBasicMaterial
                  color={i === values.pointIndex ? 'yellow' : 'white'}
                />
              </mesh>
            )
          })}
        </>
      )}
    </>
  )
}

export default CameraDebug
