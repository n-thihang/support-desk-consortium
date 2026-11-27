import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ダナン市の魅力 | スマートシティ構想とビジネスチャンス',
  description:
    'ダナン市での日系企業のビジネス展開を総合的にサポートするコンソーシアム。会計、法務、人事、物流、IT、金融など、ワンストップで支援します。',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    // canonical
  },
  openGraph: {
    images: ['@/app/favicon.ico'],
    title: 'ダナン市の魅力 | スマートシティ構想とビジネスチャンス',
    description:
      'ダナン市での日系企業のビジネス展開を総合的にサポートするコンソーシアム。会計、法務、人事、物流、IT、金融など、ワンストップで支援します。',
  },
  keywords: [
    'ダナン市 ベトナム中部',
    'ダナン 投資環境',
    'ダナン スマートシティ',
    'ダナン 世界遺産',
    'ダナン リゾート都市',
    'ベトナム 東西経済回廊',
    'ダナン ICT分野',
    'ダナン 持続可能な都市開発',
    'ダナン 経済成長',
    'ベトナム中部 港湾都市',
    'ダナン市 日本企業 投資先',
    'ベトナム ダナン ビジネス環境',
    'ダナン 交通の要所 投資機会',
    'ダナン市 ICT産業 発展',
  ],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
