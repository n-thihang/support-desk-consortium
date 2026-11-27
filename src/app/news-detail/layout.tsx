import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '最新情報・お知らせ一覧 - ダナンビジネス支援コンソーシアム',
  description:
    '日系企業のベトナム進出を支援するSupport Desk Consortiumの最新情報。現地の最新動向やサービス案内をご覧いただけます。',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    // canonical
  },
  openGraph: {
    images: ['@/app/favicon.ico'],
    title: '最新情報・お知らせ一覧 - ダナンビジネス支援コンソーシアム',
    description:
      '日系企業のベトナム進出を支援するSupport Desk Consortiumの最新情報。現地の最新動向やサービス案内をご覧いただけます。',
  },
  keywords: [
    'ダナン ニュース',
    'ベトナム ビジネス情報',
    '日系企業 ベトナム動向',
    'ダナン 最新情報',
    'ベトナム投資ニュース',
    'パソナベトナム お知らせ',
  ],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
