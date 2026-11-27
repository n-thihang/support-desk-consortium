'use client'
import { View } from '@react-three/drei'
import Scene from './_components/Scene'
import FloatingCard from './_components/floating-card'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from '@/plugins'
import ViewCanvas from './_components/view-canvas'
import { cardInformation } from './_components/card-infomation'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger)
}

const DanangCityPage = () => {
  // useGSAP(() => {
  //   const tl = gsap.timeline({
  //     scrollTrigger: {
  //       trigger: ".hero-map",
  //       start: "top top",
  //       end: "+=1000vh",
  //       scrub: 2,
  //       // pin: true,
  //       // pinSpacing: false,
  //       // markers: true,
  //     },
  //   });

  //   // tl.set(".floating-cards", { y: 0, scale: 0.5 });

  //   // tl.to(".floating-cards", {
  //   //   y: -2000,
  //   //   duration: 1,
  //   //   ease: "power2.inOut",
  //   // });
  // });
  return (
    <section className='relative hero-map'>
      <ViewCanvas />

      <View className='map-view w-screen h-screen fixed top-0 left-0'>
        <Scene />
      </View>

      <div className='relative'>
        <div className='floating-cards h-auto w-screen flex flex-col items-end px-[280px] gap-10'>
          <ul>
            {cardInformation.map(card => (
              <FloatingCard key={card.id} {...card} />
            ))}
          </ul>
          <div className='w-full h-[100vh] bg-transparent'></div>
        </div>
      </div>
    </section>
  )
}

export default DanangCityPage
