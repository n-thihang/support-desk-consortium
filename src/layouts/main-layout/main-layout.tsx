'use client'
import { ReactNode } from 'react'
import Footer from '../footer/footer'
import ScrollToTopButton from '@/components/scroll-to-top-button/scroll-to-top-button'
import { usePathname } from 'next/navigation'
import Header from '@/layouts/header/header'
import VnGirl from '@/components/vn-girl/vn-girl'
type Props = {
  children: ReactNode
}

const MainLayout = ({ children }: Props) => {
  const pathname = usePathname()
  return (
    <>
      <Header />
      {pathname === '/da-nang' ? null : (
        <>
          <ScrollToTopButton />
          <VnGirl />
        </>
      )}
      {children}
      {pathname === '/da-nang' ? null : <Footer />}
    </>
  )
}

export default MainLayout
