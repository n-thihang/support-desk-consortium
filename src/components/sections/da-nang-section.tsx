'use client'

import Image from 'next/image'
import { useEffect } from 'react'

import useElementRef from '@/hooks/useElementRef'
import { gsap } from '@/plugins'
import Birbs from '@/components/svgs/birbs'
import Location from '@/components/svgs/location'
import NonLa2 from '@assets/images/non-la-2.png'
import QuayNonLa from '@assets/images/quay-non-la.png'
import Sun from '@assets/images/sun.png'
import VietNamMap from '@assets/images/viet-nam-map.png'
import Wave3 from '@assets/images/wave-3.png'
import { CloudComponent } from '../common/cloud/cloud'
import NavigationButton from '../navigation-button/navigation-button'
import WaveEffect from '../common/wave-effect/wave-effect'
import Title from '../title/title'

export default function DaNangSection() {
  const rightContent = useElementRef<HTMLDivElement>()
  const leftContent = useElementRef<HTMLDivElement>()
  const map = useElementRef<HTMLImageElement>()
  const locationArrow1 = useElementRef<HTMLDivElement>()
  const locationArrow2 = useElementRef<HTMLDivElement>()
  const locationArrow3 = useElementRef<HTMLDivElement>()

  useEffect(() => {
    gsap.fromTo(
      [rightContent.current, leftContent.current],
      {
        translateX: i => ['100%', '-100%'][i]!,
        opacity: 0,
      },
      {
        translateX: 0,
        opacity: 1,
        scrollTrigger: {
          trigger: map.current,
          start: 'top bottom',
          end: '40% center',
          scrub: true,
          once: true,
        },
      }
    )
    gsap.to(
      [locationArrow1.current, locationArrow2.current, locationArrow3.current],
      {
        scale: 1,
        stagger: 0.5,
        duration: 1,
        scrollTrigger: {
          trigger: map.current,
          start: '40% center',
          once: true,
        },
      }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      id='da-nang-section'
      className='section xl:!pt-[450px] y-pad relative flex items-center bg-[#FFFCF8] -z-1 !pt-[300px]'
    >
      {/* <div className='relative w-full h-full bg-[#FFFCF8] -z-10' /> */}

      <div className='x-pad flex xl:flex-row flex-col-reverse gap-10 xl:gap-0 justify-center relative items-center'>
        {/* Half left */}
        <div ref={leftContent} className='w-fit'>
          <div className='xl:w-[555px] w-full flex flex-col gap-8 xl:gap-12 items-center font-bold text-center'>
            <Title title='ダナン市とは' />

            <p className='text-[15px]/[146%] xl:text-[20px]/[146%] text-app-gray text-center xl:text-left'>
              ベトナム中部最大の都市、ダナン市。
              <br />
              中央政府直下の5大都市の1つとして、ダナン市はハン川と
              <br />
              東海の沿岸に位置する。 美しい都市として知られており、
              <br />
              他の海沿岸都市にはない魅力があります。
            </p>

            <div className='h-[130px] xl:h-[148px] flex justify-center items-center relative has-[button:hover]:[&>#quaynonla]:opacity-0'>
              <Image
                id='quaynonla'
                src={QuayNonLa}
                alt=''
                className='absolute left-[-45px] top-[-30px] opacity-100 pointer-events-none transition-opacity duration-300 xl:left-[-75px] xl:top-[2px]'
                unoptimized
                draggable={false}
              />

              <div className='relative peer'>
                <NavigationButton
                  theme='red'
                  onClick={() => window.open('/da-nang', '_blank')}
                >
                  一緒にダナンを観光しましょう！
                </NavigationButton>
              </div>

              <Image
                src={NonLa2}
                alt=''
                className='absolute left-[-75px] top-[-30px] opacity-100 peer-has-hover:opacity-0 pointer-events-none transition-opacity duration-300 xl:left-[-105px] xl:top-[-2px]'
                unoptimized
                draggable={false}
              />

              <Image
                src={Wave3}
                alt=''
                width={140}
                className='absolute left-[-85px] bottom-[9px] pointer-events-none origin-[center_62%] transition-[translate_scale_opacity] duration-500 \
  scale-50 translate-x-20 opacity-0 peer-has-hover:scale-100 peer-has-hover:translate-x-0 peer-has-hover:opacity-100'
              />
              <Image
                src={Wave3}
                alt=''
                width={168}
                className='absolute right-[-88px] bottom-[2px] pointer-events-none origin-[center_62%] transition-[translate_scale_opacity] duration-500 \
  -scale-x-50 scale-y-50 -translate-x-20 opacity-0 peer-has-hover:-scale-x-100 peer-has-hover:scale-y-100 peer-has-hover:translate-x-0 peer-has-hover:opacity-100'
              />
            </div>
          </div>
        </div>

        {/* Half right, y: 5064 */}
        <div ref={rightContent} className='relative mx-6 xl:px-0'>
          <div className='absolute left-[54%] top-[11%] -z-1'>
            <CloudComponent
              width={210}
              color='#EFF9FF'
              borderColorVariant='normal'
              responsiveWidth='w-[100px] md:w-[272px]'
            />
          </div>
          <div>
            <Image alt='' ref={map} src={VietNamMap} width={625} unoptimized />
          </div>
          <Image
            src={Sun}
            alt='sun icon'
            width={0}
            height={0}
            className='absolute top-[21px] left-[11%] xl:left-[-52px] xl:min-w-max xl:w-fit w-5'
            unoptimized
            draggable={false}
          />
          <Birbs className='absolute top-[8px] left-[147px]' />
          <Birbs className='absolute top-0 left-[-200px]' />
          <Birbs className='absolute top-[13px] left-[-250px]' />
          <div className='absolute left-[50px] top-[2%] -scale-x-100 md:left-[-30px] md:top-[35px]'>
            <CloudComponent
              width={228}
              colorVariant='light'
              borderColorVariant='normal'
              responsiveWidth='w-[100px] md:w-[228px]'
            />
          </div>
          <div className='absolute left-[100px] top-[135px] hidden xl:block md:left-[280px] md:top-[270px]'>
            <CloudComponent
              width={300}
              colorVariant='light'
              borderColorVariant='normal'
              responsiveWidth='w-[100px] md:w-[300px]'
            />
          </div>

          <div
            ref={locationArrow1}
            style={{ scale: 0 }}
            className='absolute xl:top-[42%] xl:left-[52%] top-[41%] left-[53%] flex origin-bottom w-[38px] h-[38px] md:w-[75px] md:h-[75px]'
          >
            <Location className='animate-bounce' />
          </div>
          <div
            ref={locationArrow2}
            style={{ scale: 0 }}
            className='absolute xl:top-[12%] xl:left-[33%] top-[11%] left-[32%] flex origin-bottom'
          >
            <Location
              color='#5c5c5c'
              className='w-[25px] h-[25px] animate-bounce'
            />
          </div>
          <div
            ref={locationArrow3}
            style={{ scale: 0 }}
            className='absolute xl:top-[79%] xl:left-[44%] top-[77%] left-[42%] flex origin-bottom'
          >
            <Location
              color='#5c5c5c'
              className='w-[25px] h-[25px] animate-bounce'
            />
          </div>
        </div>
      </div>

      {/* Wave */}
      <WaveEffect
        // height={189}
        numberOfWave={3}
        constSetup={[
          { variant: 1, width: 291, x: 2, y: 2 },
          { variant: 2, width: 411, x: 327, y: 1 },
          { variant: 0, width: 492, x: 768, y: 0 },
          // { variant: 3, width: 392, x: 1214, y: 34 },
          // { variant: 1, width: 291, x: 1615, y: 49 },
        ]}
        className='absolute w-full xl:block hidden bottom-[250px]'
      />
      <WaveEffect
        // height={189}
        numberOfWave={3}
        constSetup={[
          { variant: 2, width: 178, x: -45, y: 2 },
          { variant: 0, width: 213, x: 140, y: 1 },
          { variant: 3, width: 170, x: 330, y: 20 },
          // { variant: 3, width: 392, x: 1214, y: 34 },
          // { variant: 1, width: 291, x: 1615, y: 49 },
        ]}
        className='absolute w-full xl:hidden bottom-[180px]'
      />
    </div>
  )
}
