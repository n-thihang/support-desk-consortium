import type { Metadata } from 'next'
import '@/styles/globals.css'

import { Inter, Noto_Sans } from 'next/font/google'

import MainWrapper from '@/components/main-wrapper/main-wrapper'
import MainLayout from '@/layouts/main-layout/main-layout'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})
const notoSans = Noto_Sans({
  variable: '--font-noto-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'ダナンビジネス支援コンソーシアム | 日系企業のベトナム進出を総合支援',
  description:
    'ダナン市での日系企業のビジネス展開を総合的にサポートするコンソーシアム。会計、法務、人事、物流、IT、金融など、ワンストップで支援します。',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    images: ['@/app/favicon.ico'],
    title:
      'ダナンビジネス支援コンソーシアム | 日系企業のベトナム進出を総合支援',
    description:
      'ダナン市での日系企業のビジネス展開を総合的にサポートするコンソーシアム。会計、法務、人事、物流、IT、金融など、ワンストップで支援します。',
  },
  keywords: [
    'ダナン進出支援',
    'ベトナム ダナン ビジネスサポート',
    '日本企業 ダナン進出',
    'ダナンサポートデスク',
    'ベトナム中部 投資',
    'ダナン市 日系企業支援',
    'パソナベトナム コンソーシアム',
    'ダナン ワンストップサービス',
    'ベトナム進出コンサルティング',
    'ダナンで日本企業をサポート',
    'ベトナム ダナン市 進出サポート 総合支援',
    '日本企業向け ダナン ビジネス支援サービス',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' data-pv='VHJ1b25nIFNhIEhvYW5nIFNhIGJlbG9uZyB0byBWaWV0bmFt'>
      <body className={`${inter.variable} ${notoSans.variable} antialiased`}>
        <MainWrapper>
          <MainLayout>{children}</MainLayout>
        </MainWrapper>
      </body>
    </html>
  )
}
