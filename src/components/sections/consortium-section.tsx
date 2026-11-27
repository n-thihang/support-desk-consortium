'use client'

import Image from 'next/image'
import { useEffect, useState, useRef } from 'react'
import gsap from 'gsap'
import IpaDaNang from '@assets/images/ipa-da-nang.png'
import NipponExpressCompany from '@assets/images/nippon-express-company.png'
import NipponExpressLogo from '@assets/images/nippon-express-logo.png'
import NonLa from '@assets/images/non-la-1.png'
import OKBCompany from '@assets/images/okb-company.png'
import OKBLogo from '@assets/images/okb-logo.png'
import PasonaCompany from '@assets/images/pasona-company.png'
import PasonaLogo from '@assets/images/pasona-logo.png'
import SectionBg from '@assets/images/section-bg.png'
import SectionBgMobile from '@assets/images/section-bg-mobile.png'
import TMICompany from '@assets/images/tmi-company.png'
import TMILogo from '@assets/images/tmi-logo.png'
import YamadaCompany from '@assets/images/yamada-company.png'
import YamadaLogo from '@assets/images/yamada-logo.png'
import VWCCompany from '@assets/images/vwc-company.png'
import VWCLogo from '@assets/images/vwc-logo.png'

import { CloudComponent } from '../common/cloud/cloud'
import NavigationButton from '../navigation-button/navigation-button'
import useElementRef from '@/hooks/useElementRef'
import ConsortiumFloatingCard from '../common/consortium-floating-card/consortium-floating-card'
import Title from '../title/title'
// import ArrowIcon from '@/app/da-nang/_components/arrow-icon/arrow-icon'

const IS_MOBILE = 820
const IS_DESKTOP = 460

export default function ConsortiumSection() {
  const container = useElementRef<HTMLDivElement>()
  const pinned = useElementRef<HTMLDivElement>()

  const title = useElementRef<HTMLParagraphElement>()
  const contentContainer = useElementRef<HTMLDivElement>()
  const cardsGroupContainer = useElementRef<HTMLDivElement>()
  const cardsContainer = useElementRef<HTMLDivElement>()
  const consortiumText1 = useElementRef<HTMLDivElement>()
  const scrollRightTextRef = useElementRef<HTMLDivElement>()

  const [horizontalScrollOffset, setHorizontalScrollOffset] = useState(460)
  const [maxOffset, setMaxOffset] = useState(460)
  const scrollRef = useRef(460)
  const isDragging = useRef(false)
  const dragStartX = useRef(0)
  const dragScrollStart = useRef(460)
  const dragMoved = useRef(false)

  useEffect(() => {
    scrollRef.current = horizontalScrollOffset
  }, [horizontalScrollOffset])

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768
      const newMax = isMobile ? IS_MOBILE : IS_DESKTOP
      setMaxOffset(newMax)

      if (isMobile && scrollRef.current === IS_DESKTOP) {
        setHorizontalScrollOffset(IS_MOBILE)
        if (cardsContainer.current && scrollRightTextRef.current) {
          gsap.to([cardsContainer.current, scrollRightTextRef.current], {
            x: IS_MOBILE,
            duration: 0.5,
            overwrite: true,
          })
        }
        if (consortiumText1.current) {
          gsap.to(consortiumText1.current, {
            y: 0,
            duration: 0.5,
            overwrite: true,
          })
        }
      } else if (!isMobile && scrollRef.current >= IS_DESKTOP) {
        setHorizontalScrollOffset(IS_DESKTOP)
        if (cardsContainer.current && scrollRightTextRef.current) {
          gsap.set([cardsContainer.current, scrollRightTextRef.current], {
            x: IS_DESKTOP,
            duration: 0.5,
            overwrite: true,
          })
        }
        if (consortiumText1.current) {
          gsap.set(consortiumText1.current, {
            y: 0,
            duration: 0.5,
            overwrite: true,
          })
        }
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardsContainer, consortiumText1])
  const touchStart = useRef(0)
  const touchScrollStart = useRef(0)

  useEffect(() => {
    gsap.fromTo(
      title.current,
      { opacity: 0, translateY: 100 },
      {
        opacity: 1,
        translateY: 0,
        scrollTrigger: {
          trigger: container.current,
          start: `top+=${title.current.offsetTop} bottom-=${64}`,
          end: `top+=${title.current.offsetTop} bottom-=${384}`,
          scrub: true,
        },
      }
    )
    gsap.fromTo(
      contentContainer.current,
      { opacity: 0, translateY: 100 },
      {
        opacity: 1,
        translateY: 0,
        scrollTrigger: {
          trigger: container.current,
          start: `top+=${contentContainer.current.offsetTop} bottom-=${128}`,
          end: `top+=${contentContainer.current.offsetTop} bottom-=${768}`,
          scrub: true,
        },
      }
    )

    // We want to pin the cardsGroupContainer when it is in the center of the screen.
    // Calculate the bottom of the cardsGroupContainer.
    const div = cardsGroupContainer.current.parentElement!
    // This is the bottom distance of the cardsGroupContainer within the "pinned" div
    const bottom = 1886 - div.offsetTop - div.offsetHeight
    // This is the bottom distance of the cardsGroupContainer within the viewpoint
    const centeredBottom =
      (window.innerHeight - cardsGroupContainer.current.offsetHeight - 120) / 2
    // This is the threshold where the animation should start
    const animateBottom = Math.floor(Math.max(0, bottom - centeredBottom))

    const config = {
      ease: 'none',
      scrollTrigger: {
        trigger: container.current,
        start: `bottom-=${1536 + animateBottom} bottom`,
        end: `bottom-=${animateBottom} bottom`,
        scrub: true,
      },
    }

    gsap.fromTo(pinned.current, { top: 0 }, { top: 0, ...config })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const cardsElement = cardsContainer.current
    const cardsGroup = cardsGroupContainer.current
    if (!cardsElement || !cardsGroup) return

    const applyOffset = (newOffset: number, fast = false) => {
      setHorizontalScrollOffset(newOffset)

      gsap.to(cardsElement, {
        x: newOffset,
        duration: fast ? 0.3 : 0.8,
        ease: fast ? 'power1.out' : 'power1.inOut',
        overwrite: true,
      })

      const scrollProgress = Math.max(
        0,
        Math.min(1, (maxOffset - newOffset) / maxOffset)
      )
      const textOffset = scrollProgress * -150

      gsap.to([consortiumText1.current], {
        y: textOffset,
        duration: fast ? 0.3 : 0.8,
        ease: fast ? 'power1.out' : 'power1.inOut',
        overwrite: true,
      })
    }

    const getMinLimit = () => {
      if (!cardsContainer.current) return 0
      const gap = window.innerWidth < 1536 ? 16 : 90

      const containerWidth = cardsContainer.current.scrollWidth
      const limit = (window.innerWidth - containerWidth) / 2 - gap
      return Math.min(maxOffset, limit)
    }

    // --- Trackpad / mouse-wheel horizontal swipe (deltaX) ---
    function handleWheel(e: WheelEvent) {
      const minLimit = getMinLimit()

      // Prefer horizontal delta (trackpad two-finger swipe)
      // Fall back to vertical delta only when there is no horizontal movement
      const delta = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : 0
      if (delta === 0) return

      e.preventDefault()
      e.stopPropagation()

      const newOffset = Math.max(
        minLimit,
        Math.min(maxOffset, scrollRef.current - delta)
      )
      scrollRef.current = newOffset
      applyOffset(newOffset, true)
    }

    // --- Mouse drag (click-and-drag) ---
    function handlePointerDown(e: PointerEvent) {
      isDragging.current = true
      dragMoved.current = false
      dragStartX.current = e.clientX
      dragScrollStart.current = scrollRef.current
      cardsGroup.style.cursor = 'grabbing'
    }

    function handlePointerMove(e: PointerEvent) {
      if (!isDragging.current) return
      const deltaX = dragStartX.current - e.clientX
      if (Math.abs(deltaX) > 5) {
        dragMoved.current = true
      }
      const minLimit = getMinLimit()
      const newOffset = Math.max(
        minLimit,
        Math.min(maxOffset, dragScrollStart.current - deltaX)
      )
      scrollRef.current = newOffset
      applyOffset(newOffset, true)
    }

    function handlePointerUp() {
      if (!isDragging.current) return
      isDragging.current = false
      cardsGroup.style.cursor = 'grab'
    }

    function handleClick(e: MouseEvent) {
      if (dragMoved.current) {
        e.preventDefault()
        e.stopPropagation()
      }
    }

    // --- Touch swipe (mobile) ---
    function handleTouchStart(e: TouchEvent) {
      touchStart.current = e.touches[0]?.clientX ?? 0
      touchScrollStart.current = scrollRef.current
      dragMoved.current = false
    }

    function handleTouchMove(e: TouchEvent) {
      const touchCurrent = e.touches[0]?.clientX ?? 0
      const deltaX = touchStart.current - touchCurrent
      const minLimit = getMinLimit()
      const newOffset = Math.max(
        minLimit,
        Math.min(maxOffset, touchScrollStart.current - deltaX)
      )

      if (Math.abs(deltaX) > 5) {
        dragMoved.current = true
        e.preventDefault()
        e.stopPropagation()
        scrollRef.current = newOffset
        applyOffset(newOffset, true)
      }
    }

    cardsGroup.style.cursor = 'grab'
    cardsGroup.style.userSelect = 'none'

    cardsGroup.addEventListener('wheel', handleWheel, { passive: false })
    cardsGroup.addEventListener('pointerdown', handlePointerDown)
    cardsGroup.addEventListener('pointermove', handlePointerMove)
    cardsGroup.addEventListener('pointerup', handlePointerUp)
    cardsGroup.addEventListener('pointercancel', handlePointerUp)
    cardsGroup.addEventListener('click', handleClick, { capture: true })
    cardsGroup.addEventListener('touchstart', handleTouchStart, {
      passive: true,
    })
    cardsGroup.addEventListener('touchmove', handleTouchMove, {
      passive: false,
    })

    return () => {
      cardsGroup.removeEventListener('wheel', handleWheel)
      cardsGroup.removeEventListener('pointerdown', handlePointerDown)
      cardsGroup.removeEventListener('pointermove', handlePointerMove)
      cardsGroup.removeEventListener('pointerup', handlePointerUp)
      cardsGroup.removeEventListener('pointercancel', handlePointerUp)
      cardsGroup.removeEventListener('click', handleClick, { capture: true })
      cardsGroup.removeEventListener('touchstart', handleTouchStart)
      cardsGroup.removeEventListener('touchmove', handleTouchMove)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [maxOffset])
  return (
    <div
      id='consortium-section'
      className='w-full xl:pt-[200px] relative flex flex-col justify-center gap-[107px] xl:gap-[350px]'
      ref={container}
    >
      <div
        className='section flex justify-center x-pad'
        ref={pinned}
        style={{ left: 0, top: 0 }}
      >
        {/* Background */}
        <div className='absolute left-0 right-0 top-[-100px] xl:top-[-230px] pointer-events-none'>
          <Image
            src={SectionBg}
            height={0}
            width={0}
            sizes='100vw'
            alt=''
            className='w-full h-full object-cover pointer-events-none hidden md:block'
            draggable={false}
          />
          <Image
            src={SectionBgMobile}
            height={2276}
            alt=''
            className='w-full h-full object-fill pointer-events-none md:hidden'
            draggable={false}
          />
        </div>

        <div className='absolute left-0 right-0 bottom-[-160px] h-0'>
          <div className='absolute left-[10px] top-[-70px] md:left-[250px] md:top-[50px]'>
            <CloudComponent
              width={401}
              colorVariant='light'
              borderColorVariant='normal'
              responsiveWidth='w-[200.5px] md:w-[401px]'
            />
          </div>
          <div className='absolute right-[70px] top-[-100px] md:right-[300px] md:top-[-50px] '>
            <CloudComponent
              width={401}
              colorVariant='light'
              borderColorVariant='normal'
              horizontallyInverted
              responsiveWidth='w-[200.5px] md:w-[401px]'
            />
          </div>
        </div>

        {/* Content */}
        <div className='flex flex-col gap-[52px] xl:gap-36 items-center mt-24'>
          <Title title='本コンソーシアムについて' ref={title} />

          {/* Participating Companies */}
          <div
            ref={contentContainer}
            className='flex flex-col-reverse xl:flex-row-reverse justify-center items-center'
          >
            {/* IPA DaNang */}
            <div className='relative w-fit h-fit'>
              <div className='w-[680px] h-[680px] absolute top-0 left-10'>
                <Image
                  src={IpaDaNang}
                  width={0}
                  height={0}
                  className='absolute w-full h-full -left-12 -top-16 opacity-0 xl:opacity-100'
                  alt=''
                  sizes='100vw'
                  unoptimized
                  draggable={false}
                />
              </div>
              <Image
                src={IpaDaNang}
                width={0}
                height={0}
                className='w-full h-full opacity-100 xl:opacity-0 -top-9 relative'
                alt=''
                unoptimized
                draggable={false}
              />
            </div>
            <div className='relative w-full max-w-[384px] xl:max-w-[512px] bg-app-red rounded-full flex flex-col justify-center items-center gap-6 aspect-square'>
              <div className='font-semibold text-[68px]/[72%] text-white z-10 flex gap-2'>
                +6{' '}
                <p className='font-bold text-[16px]/[146%] text-white z-10'>
                  パートナー企業・
                  <br />
                  団体数
                </p>
              </div>
              <p className='font-bold text-sm xl:text-[16px]/[146%] text-white text-center z-10'>
                本コンソーシアムは、ダナン市に進出を
                <br />
                検討されている日本企業様への
                <br />
                法律・会計・人事・物流・金融・IT・Webマーケティング
                <br />
                分野のご支援のために <br className='block lg:hidden' />
                組成したコンソーシアムです。
              </p>
              <NavigationButton
                theme='white'
                onClick={() => window.open('/consortium', '_blank')}
                className='z-10'
              >
                ご支援内容
              </NavigationButton>
            </div>

            <div className='absolute w-[370px] h-[645px] left-[290px] top-[140px] hidden xl:block'>
              <Image
                src={NonLa}
                width={344}
                height={645}
                alt=''
                draggable={false}
              />
            </div>
            <div className='absolute w-[180px] left-[40px] top-[190px] xl:hidden'>
              <Image
                src={NonLa}
                width={0}
                height={0}
                className='w-full'
                alt=''
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Consortium companies */}
      <div className='z-1'>
        <div
          ref={cardsGroupContainer}
          className='relative x-pad-small flex justify-center'
        >
          {/* Arrow indicator - positioned separately to stay visible */}
          <div className='absolute right-4 2xl:right-[90px] top-6 z-10 md:-top-5'>
            <Image
              src={'/assets/images/arrow-right.gif'}
              width={50}
              height={50}
              alt=''
            />
          </div>
          <div className='flex flex-col w-max items-start'>
            <div
              ref={scrollRightTextRef}
              className='text-black font-bold text-base xl:text-xl flex items-center mb-5 h-[50px] md:h-0'
            >
              {/* Spacer for arrow on mobile */}
            </div>
            <div
              ref={cardsContainer}
              className='space-x-9 pb-5'
              style={{
                display: '-webkit-inline-box',
                // transform: 'translateX(460px)',
              }}
            >
              {companies.map((item, index) => (
                <ConsortiumFloatingCard key={index} {...item} />
              ))}
            </div>
          </div>
          <div
            ref={consortiumText1}
            className='absolute left-[20px] lg:left-[10%] xl:left-[10%] 2xl:left-[18%] xl:top-[-60px] transform flex flex-row justify-center min-h-max'
          >
            <p className='font-bold text-[24px] xl:text-[36px]/[100%] text-app-red writing-mode-vertical-rl min-h-max whitespace-nowrap'>
              パートナ ー企業・団体
            </p>
          </div>
          {/* <p
                ref={consortiumText1}
                className='absolute left-[262px] top-[-60px] rotate-90 transform font-bold text-[32px]/[146%] text-app-red'
              >
                パートナー企業・団体
              </p> */}
        </div>
      </div>
    </div>
  )
}

const companies = [
  {
    background: PasonaCompany,
    logo: PasonaLogo,
    name: 'パソナグループ',
    description:
      '「社会課題の解決」を使命に、多様な人材サービスとソリューションを提供',
    link: 'https://pasona.vn/',
    title: 'パソナグループ',
    logoWidth: 172,
    logoHeight: 34,
  },
  {
    background: OKBCompany,
    logo: OKBLogo,
    name: '大垣共立銀行',
    description:
      '地域と世界をつなぐ地方銀行として、東南アジアでの事業展開を支援',
    link: 'https://www.okb.co.jp/company/management/foreign-support/#hanoi',
    title: '大垣共立銀行',
    logoWidth: 69,
    logoHeight: 40,
  },
  {
    background: NipponExpressCompany,
    logo: NipponExpressLogo,
    name: '日本通運',
    description:
      '「グローバルロジスティクス企業」として、世界をつなぐ物流インフラを提供',
    link: 'https://www.nipponexpress-holdings.com/ja/',
    title: '日本通運',
    logoWidth: 168,
    logoHeight: 30,
  },
  {
    background: YamadaCompany,
    logo: YamadaLogo,
    name: '山田&パートナーズ',
    description:
      '「信頼される専門家集団」として、高品質な税務・会計サービスを提供',
    link: 'https://www.yamada-partners.jp/office',
    title: '山田&パートナーズ',
    logoWidth: 109,
    logoHeight: 36,
  },
  {
    background: TMICompany,
    logo: TMILogo,
    name: 'TMI総合法律事務所 ',
    description: '最善の法的サービスを提供する戦略的パートナー',
    link: 'https://www.tmi.gr.jp',
    title: 'TMI総合法律事務所',
    logoWidth: 49,
    logoHeight: 40,
  },
  {
    background: VWCCompany,
    logo: VWCLogo,
    name: 'VWCジャパン',
    description:
      'ベトナム進出日系企業に特化したWEBマーケティングの戦略パートナー',
    link: 'https://vnweb-consulting.com/',
    title: 'VWCジャパン',
    logoWidth: 121,
    logoHeight: 40,
  },
]
