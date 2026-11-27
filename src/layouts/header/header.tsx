'use client'

import gsap from 'gsap'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import { ScrollTrigger, ScrollToPlugin } from '@/plugins'
import MenuItem from '@/layouts/header/menu-item'
import useElementRef from '@/hooks/useElementRef'
import Menu from '@/components/svgs/menu'
import PasonaLogo from '@assets/images/pasona-logo.png'
import { usePathname } from 'next/navigation'

const SCROLL_THRESHOLD = 300
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}
export default function HeaderBar() {
  const [open, setOpen] = useState(false)
  const [isMapVisible, setIsMapVisible] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const menuRef = useElementRef<HTMLDivElement>()
  const buttonRef = useElementRef<HTMLButtonElement>()

  // Close menu on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (
        open &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [open, menuRef, buttonRef])

  // Function to scroll to notification section using GSAP
  const scrollToComponent = (id: string) => {
    gsap.registerPlugin(ScrollToPlugin)

    // Check if we're on the home page
    if (pathname !== '/') {
      // Navigate to home page with hash
      window.location.href = `/#${id}`
      setOpen(false)
      return
    }

    const component = document.getElementById(id)
    if (component) {
      gsap.to(window, {
        duration: 1.5,
        scrollTo: {
          y: component,
          offsetY: 0,
        },
        ease: 'power2.inOut',
      })
    }
    setOpen(false)
  }

  useEffect(() => {
    // gsap.set(menuRef.current, { scale: 0, translateY: -32 })
    const menuController = gsap.to(menuRef.current, {
      scale: open ? 1 : 0,
      translateY: open ? 0 : -32,
      duration: 0.3,
    })

    return () => {
      menuController.kill()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    function checkMapVisibility() {
      const isMapVisible = document.body.hasAttribute('data-map-visible')
      if (isMapVisible === true) {
        setIsMapVisible(isMapVisible)
      } else {
        setTimeout(() => {
          setIsMapVisible(isMapVisible)
        }, 1000)
      }
    }

    // Check initial state
    checkMapVisibility()

    // Create observer for body attribute changes
    const observer = new MutationObserver(checkMapVisibility)
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['data-map-visible'],
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  // Track scroll position for consortium and detail pages
  useEffect(() => {
    const isConsortiumOrDetailPage =
      pathname === '/consortium' || pathname?.startsWith('/news-detail/')

    if (!isConsortiumOrDetailPage) {
      setIsScrolled(false)
      return
    }

    function handleScroll() {
      const scrollPosition = window.scrollY
      const shouldBeScrolled = scrollPosition > SCROLL_THRESHOLD

      setIsScrolled(prevScrolled =>
        prevScrolled !== shouldBeScrolled ? shouldBeScrolled : prevScrolled
      )
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Check initial state

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [pathname])

  useEffect(() => {
    ScrollTrigger.create({
      trigger: '.nav-header',
      start: 'top top',
      endTrigger: '.end-scene',
      end: 'bottom bottom',
      pin: true,
      pinType: 'fixed',
      pinReparent: true,
      pinSpacing: false,
    })
  }, [])

  // Determine which logo to show
  function getLogoSrc() {
    // For da-nang page, use existing logic
    if (pathname === '/da-nang' && !isMapVisible) {
      return PasonaLogo
    }

    // For consortium and detail pages, change based on scroll
    if (pathname === '/consortium' || pathname?.startsWith('/news-detail/')) {
      return isScrolled ? PasonaLogo : PasonaLogo
    }

    // Default to dark logo
    return PasonaLogo
  }

  return (
    <header className='nav-header w-full z-50 pointer-events-none max-w-[1920px] mx-auto !top-0'>
      <div
        ref={menuRef}
        style={{ scale: 0, translate: '0 -32px' }}
        className='absolute top-20 right-[4%] xl:right-[5%] w-[256px] bg-white border- [1px] border- app-light-gray px-4 py-2 rounded-[6px] shadow-[-8px_8px_12px_0px_rgba(0,0,0,0.25)] origin-top-right pointer-events-auto'
      >
        <nav className='flex flex-col'>
          <MenuItem
            label='お知らせ'
            separator
            onClick={() => scrollToComponent('notification-section')}
          />
          <MenuItem
            label='本コンソーシアムについて'
            separator
            href='consortium'
            target='_blank'
          />
          <MenuItem
            label='ダナン市とは'
            separator
            href='da-nang'
            target='_blank'
          />
          <MenuItem label='お問い合わせ' href='/form' target='_blank' />
        </nav>
      </div>
      <div
        className={`absolute h-20 w-full flex flex-row justify-between items-center pointer-events-auto max-w-[1920px] mx-auto header-x-pad transition-colors duration-300 ${(pathname === '/da-nang' && !isMapVisible) || pathname !== '/da-nang' ? 'bg-white' : 'bg-white lg:bg-transparent'}`}
      >
        <div
          onClick={() => {
            window.location.href = '/'
          }}
          className='cursor-pointer'
        >
          <Image
            id='header-pasona-logo'
            src={getLogoSrc()}
            alt='Pasona company logo'
            height={45}
          />
        </div>
        <button
          ref={buttonRef}
          type='button'
          title='menu button'
          className={`w-14 h-14 ${open ? 'bg-white text-app-red' : 'bg-app-red text-white'} rounded-[16px] flex justify-center items-center transition-colors duration-[400ms] cursor-pointer`}
          onClick={() => setOpen(prev => !prev)}
        >
          <Menu open={open} color='currentColor' />
        </button>
      </div>
    </header>
  )
}
