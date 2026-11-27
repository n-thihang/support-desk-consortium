'use client'

import { useRef } from 'react'
import { Group } from 'three'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from '@/plugins'
import { useThree } from '@react-three/fiber'
import FloatingMap from './floating-map'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger)
}

const Scene = () => {
  const mapRef = useRef<Group>(null)
  const { camera } = useThree()
  // const canvas = document.querySelector('.map-view')

  useGSAP(() => {
    if (!mapRef.current || !camera) return

    // Keep the map at center
    gsap.set(mapRef.current.position, { x: 0, y: 0, z: 0 })
    // Start camera at default position looking at center
    gsap.set(camera.position, { x: 0, y: 0, z: 2.5 })
    // camera.lookAt(0, 0, 0); // Make sure camera is looking at map center

    // Phase 1: Zoom animation by moving camera closer and adjusting target
    const zoomTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.hero-map',
        start: 'top top',
        end: 'bottom bottom-=5000',
        scrub: 2,
        // pin: canvas as HTMLElement,
        // pinSpacing: false,
        // markers: true,
      },
    })

    zoomTl
      .to(camera.position, {
        z: 0.3,
        y: 0.3,
        duration: 0.2,
        ease: 'power2.inOut',
        // onUpdate: function () {
        //   camera.lookAt(0, 0, 0);
        // },
      })
      .to(camera.position, {
        z: 0.3,
        y: 0.4,
        x: 0.1,
        duration: 0.2,
        ease: 'power2.inOut',
      })

      .to(camera.position, {
        z: 0.3,
        y: 0.25,
        x: 0.1,
        duration: 0.2,
        ease: 'power2.inOut',
      })
      .to(camera.position, {
        z: 0.3,
        y: 0.2,
        x: -0.1,
        duration: 0.2,
        ease: 'power2.inOut',
      })
      .to(camera.position, {
        z: 2.5,
        y: 0,
        x: 0,
        duration: 0.3,
        ease: 'power2.inOut',
      })
      .to(camera.position, {
        z: 0.3,
        y: 0.5,
        x: -0.47,
        duration: 0.2,
        ease: 'power2.inOut',
      })

    // .to(camera.position, {
    //   z: 2.5,
    //   y: 0,
    //   x: 0,
    //   duration: 0.3,
    //   ease: 'power2.inOut',
    // })
    // .to(mapRef.current.position, {
    //   x: 0.2,
    //   y: -0.2,
    //   duration: 1,
    //   ease: "power2.inOut",
    //   onUpdate: function () {
    //     camera.lookAt(0, 0, 0);
    //   },
    // });

    // // Phase 2: Allow normal scrolling after zoom is complete
    // ScrollTrigger.create({
    //   trigger: ".hero-map",
    //   start: "+=1000vh", // Start after the extended zoom phase
    //   end: "bottom bottom",
    //   scrub: 4, // Slower scrolling for the content sections
    //   onUpdate: _self => {
    //     // Keep camera looking at center
    //     camera.lookAt(0, 0, 0);
    //   },
    // });
  })

  return <FloatingMap ref={mapRef} />
}

export default Scene
