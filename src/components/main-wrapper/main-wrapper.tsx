'use client'
import useSmoothScroll from '@/hooks/useSmoothScroll'
import { usePathname } from 'next/navigation'
import React from 'react'

const MainWrapper = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname()

  // Enable smooth scroll only when not on da-nang page
  useSmoothScroll(pathname !== '/da-nang')

  return (
    <>
      {pathname === '/da-nang' ? (
        <div
          // id='smooth-wrapper'
          className='max-w-[1920px] mx-auto relative overflow-hidden'
        >
          <main className='bg-[#FFFCF8]'>{children}</main>
          {/* <main id='smooth-content'>{children}</main> */}
        </div>
      ) : (
        <div
          id='smooth-wrapper'
          className='max-w-[1920px] mx-auto relative overflow-hidden'
        >
          <main id='smooth-content' className='bg-[#FFFCF8]'>
            {children}
          </main>
        </div>
      )}
    </>
  )
}

export default MainWrapper
