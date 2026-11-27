import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'コンソーシアムについて | 主宰企業・共同企業のご紹介',
  description:
    'パソナベトナムを主宰企業とし、日本通運、山田＆パートナーズ、TMIアソシエイツ、OKBが共同で運営。会計、法務、人事、物流、IT、金融の各分野でワンストップ支援します。日系企業のベトナム進出を総合的にサポートします。',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    // canonical
  },
  openGraph: {
    images: ['@/app/favicon.ico'],
    title: 'コンソーシアムについて | 主宰企業・共同企業のご紹介',
    description:
      'パソナベトナムを主宰企業とし、日本通運、山田＆パートナーズ、TMIアソシエイツ、OKBが共同で運営。会計、法務、人事、物流、IT、金融の各分野でワンストップ支援します。日系企業のベトナム進出を総合的にサポートします。',
  },
  keywords: [
    'ダナン ビジネスコンソーシアム',
    'パソナベトナム 共同企業',
    '日系企業 ベトナム支援体制',
    '会計サービス ダナン',
    '法務サポート ベトナム',
    '人事支援 ダナン',
    '物流サービス ベトナム',
    'IT支援 ダナン',
    '金融サービス ベトナム',
    '日通 ベトナム',
    'TMIアソシエイツ',
    '山田&パートナーズ',
    'OKB銀行',
    'ベトナム 会計・法務・人事 ワンストップ支援',
    'ダナン 現地に精通した日本人専門家',
    'ベトナム進出 継続的フォロー',
    '日本企業 ベトナム 総合支援コンソーシアム',
  ],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
