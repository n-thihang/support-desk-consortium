'use client'

import { useRef, RefObject, useEffect } from 'react'
import * as THREE from 'three'
import { Group } from 'three'
import { useThree } from '@react-three/fiber'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import FloatingMap from '../floating-map/floating-map'
import { getStepProgressPoints } from '../../_constants/step-progress-points'
// import CameraDebug from '../camera-debug/camera-debug'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger)
}

interface SceneProps {
  disclaimerRef: RefObject<HTMLDivElement>
  markerHoverRef: RefObject<HTMLDivElement>
}

/**
 * pc         → desktop position
 * mobZ       → mobile Z position
 * mobXOffset → mobile framing X
 * mobYOffset → mobile framing Y
 */
const CAMERA_POINTS = [
  { pc: new THREE.Vector3(0, 0, 2.5), mobZ: 5.2 },

  // Da Nang Airport
  {
    pc: new THREE.Vector3(0.08, 0.25, 0.33),
    mobZ: 0.85,
    mobXOffset: -0.09,
    mobYOffset: -0.13,
  },

  // Dragon Bridge
  {
    pc: new THREE.Vector3(0.12, 0.3, 0.4),
    mobZ: 0.9,
    mobXOffset: 0.12,
    mobYOffset: -0.13,
  },

  // Hoi An
  {
    pc: new THREE.Vector3(0.08, 0.22, 0.35),
    mobZ: 0.75,
    mobXOffset: 0.07,
    mobYOffset: -0.12,
  },

  // My Son
  {
    pc: new THREE.Vector3(-0.08, 0.14, 0.35),
    mobZ: 0.75,
    mobXOffset: 0.09,
    mobYOffset: -0.11,
  },

  // Ba Na Hills
  {
    pc: new THREE.Vector3(-0.1, 0.24, 0.35),
    mobZ: 0.6,
    mobXOffset: -0.09,
    mobYOffset: -0.1,
  },

  // Da Nang IT Park
  {
    pc: new THREE.Vector3(-0.08, 0.37, 0.35),
    mobZ: 0.75,
    mobXOffset: -0.08,
    mobYOffset: -0.14,
  },

  // Da Nang Software Park 1
  {
    pc: new THREE.Vector3(-0.05, 0.47, 0.35),
    mobZ: 0.8,
    mobXOffset: 0.04,
    mobYOffset: -0.1,
  },

  // Da Nang City Administrative Center
  {
    pc: new THREE.Vector3(-0.08, 0.37, 0.35),
    mobZ: 0.85,
    mobXOffset: 0.05,
    mobYOffset: -0.13,
  },

  // Da Nang Software Park 2
  {
    pc: new THREE.Vector3(0.05, 0.4, 0.37),
    mobZ: 0.82,
    mobXOffset: 0.08,
    mobYOffset: -0.14,
  },

  // Tien Sa Port
  {
    pc: new THREE.Vector3(0.18, 0.43, 0.25),
    mobZ: 0.4,
    mobXOffset: 0.05,
    mobYOffset: -0.06,
  },

  // End Scene
  { pc: new THREE.Vector3(0, 0, 2.5), mobZ: 5.2 },
]

// ----------------------
// Curves
// ----------------------

const desktopCurve = new THREE.CatmullRomCurve3(
  CAMERA_POINTS.map(p => p.pc),
  false,
  'catmullrom',
  0.5
)

const mobileCurve = new THREE.CatmullRomCurve3(
  CAMERA_POINTS.map(p => new THREE.Vector3(p.pc.x, p.pc.y, p.mobZ)),
  false,
  'catmullrom',
  0.5
)

// ----------------------
// Utils
// ----------------------

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

// Step progress points matching page.tsx for camera sync

// ----------------------
// Scene
// ----------------------

const Scene = ({ disclaimerRef, markerHoverRef }: SceneProps) => {
  const mapRef = useRef<Group>(null)
  const { camera, size } = useThree()
  // const [debugMode, setDebugMode] = useState(false)

  // Track size in ref to avoid stale closure in GSAP callback
  const sizeRef = useRef(size)
  // Store current scroll progress to update camera on resize
  const scrollProgressRef = useRef(0)
  // Track previous canHover value to avoid React re-renders on every scroll frame
  const canHoverRef = useRef<boolean | null>(null)

  // Function to update camera position based on current scroll progress
  // Uses custom mapping from step progress points to CAMERA_POINTS
  const updateCameraPosition = (t: number) => {
    const isMobileNow = sizeRef.current.width < 768
    const isDesktop = sizeRef.current.width >= 1280
    const stepProgressPoints = getStepProgressPoints(isDesktop)

    // Find which segment we're in
    let stepIndex = 0
    for (let i = 0; i < stepProgressPoints.length - 1; i++) {
      const current = stepProgressPoints[i]
      const next = stepProgressPoints[i + 1]
      if (
        current !== undefined &&
        next !== undefined &&
        t >= current &&
        t < next
      ) {
        stepIndex = i
        break
      }
    }
    if (t >= 1) stepIndex = stepProgressPoints.length - 2

    // Calculate localT within the range between 2 steps
    const startProgress = stepProgressPoints[stepIndex] ?? 0
    const endProgress = stepProgressPoints[stepIndex + 1] ?? 1
    let localT =
      endProgress !== startProgress
        ? (t - startProgress) / (endProgress - startProgress)
        : 0

    // Apply gentle ease-in-out for smoother transitions
    // Blend eased value with linear to reduce jerkiness
    const easeInOutQuad = (x: number): number => {
      return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2
    }

    // Mix 60% eased + 40% linear for gentler effect
    const easedT = easeInOutQuad(localT)
    localT = 0.6 * easedT + 0.4 * localT

    // Get 2 adjacent CAMERA_POINTS
    const p0 = CAMERA_POINTS[stepIndex]
    const p1 = CAMERA_POINTS[stepIndex + 1]

    if (!p0 || !p1) return

    // Lerp between 2 points with eased localT
    const z0 = isMobileNow ? (p0.mobZ ?? p0.pc.z) : p0.pc.z
    const z1 = isMobileNow ? (p1.mobZ ?? p1.pc.z) : p1.pc.z

    const pos = new THREE.Vector3(
      lerp(p0.pc.x, p1.pc.x, localT),
      lerp(p0.pc.y, p1.pc.y, localT),
      lerp(z0, z1, localT)
    )

    // Mobile offset (interpolated)
    if (isMobileNow) {
      const mobYOffset = lerp(p0.mobYOffset ?? 0, p1.mobYOffset ?? 0, localT)
      const mobXOffset = lerp(p0.mobXOffset ?? 0, p1.mobXOffset ?? 0, localT)
      pos.y += mobYOffset
      pos.x += mobXOffset
    }

    camera.position.copy(pos)
  }

  useEffect(() => {
    sizeRef.current = size
    // Update camera aspect ratio when viewport changes
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.aspect = size.width / size.height
      camera.updateProjectionMatrix()
    }

    // Force update camera position based on current scroll progress
    updateCameraPosition(scrollProgressRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size, camera])

  useGSAP(() => {
    if (!mapRef.current || !camera) return

    const isMobile = sizeRef.current.width < 768

    const startPos = isMobile
      ? mobileCurve.getPoint(0)
      : desktopCurve.getPoint(0)

    camera.position.copy(startPos)
    // camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()

    const cam = { t: 0 }

    gsap
      .timeline({
        scrollTrigger: {
          trigger: '.hero-map',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 2,
        },
      })
      .to(cam, {
        t: 1,
        ease: 'none',
        onUpdate: () => {
          // Skip animation when in debug mode
          // if (debugMode) return

          // console.log('camera.position.y', camera.position.y)
          // console.log('camera.position.x', camera.position.x)
          // console.log('camera.position.z', camera.position.z)

          // Save current progress to ref for resize handling
          scrollProgressRef.current = cam.t

          // Update camera position
          updateCameraPosition(cam.t)

          // Disclaimer
          const isZoomedOut = camera.position.z >= 2
          const isZoomedIn = camera.position.z >= 0.8
          if (disclaimerRef.current) {
            gsap.to(disclaimerRef.current, {
              opacity: isZoomedOut ? 1 : 0,
              duration: 0.25,
              overwrite: 'auto',
            })
          }

          const headerLogo = document.getElementById('header-pasona-logo')
          if (headerLogo) {
            const isLargeScreen = sizeRef.current.width >= 1024
            gsap.to(headerLogo, {
              opacity: isZoomedOut || !isLargeScreen ? 1 : 0,
              pointerEvents: isZoomedOut || !isLargeScreen ? 'auto' : 'none',
              duration: 0.25,
              overwrite: 'auto',
            })
          }

          // Marker hover
          if (markerHoverRef.current) {
            gsap.to(markerHoverRef.current, {
              visibility: isZoomedIn ? 'visible' : 'hidden',
            })
          }

          // Enable/disable marker hover only when value changes (avoid per-frame re-renders)
          if (canHoverRef.current !== isZoomedIn) {
            canHoverRef.current = isZoomedIn

            // Toggle hover interaction globally via pure CSS class on document body
            if (isZoomedIn) {
              document.body.classList.remove('map-markers-disabled')
            } else {
              document.body.classList.add('map-markers-disabled')
            }
          }
        },
      })

    ScrollTrigger.refresh()
  }, [])

  return (
    <>
      <FloatingMap ref={mapRef} />

      {/* Debug curves */}
      {/* <Line points={desktopCurve.getPoints(100)} color='red' />
      <Line points={mobileCurve.getPoints(100)} color='blue' /> */}
    </>
  )
}

export default Scene
