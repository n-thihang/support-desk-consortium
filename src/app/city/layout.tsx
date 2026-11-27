import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '都市サポートデスク | 総合都市サービス・ビジネス支援コンソーシアム',
  description:
    '都市での企業・個人のビジネス展開を総合的にサポートするコンソーシアム。会計、法務、人事、物流、IT、金融など、ワンストップで支援します。',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    // canonical
  },
  openGraph: {
    images: ['@/app/favicon.ico'],
    title: '都市サポートデスク | 総合都市サービス・ビジネス支援コンソーシアム',
    description:
      '都市での企業・個人のビジネス展開を総合的にサポートするコンソーシアム。会計、法務、人事、物流、IT、金融など、ワンストップで支援します。',
  },
  keywords: [
    '都市 ビジネス支援',
    '都市 投資環境',
    '都市 スマートシティ',
    '都市 経済発展',
    '都市 企業支援',
    '都市 ワンストップサービス',
    '都市 ICT分野',
    '都市 持続可能な開発',
    '都市 経済成長',
    '都市 ビジネス環境',
    '都市 日本企業 投資先',
    '都市 コンソーシアム',
    '都市 交通の要所 投資機会',
    '都市 産業発展 支援',
  ],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
