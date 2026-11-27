import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'プライバシーポリシー・セキュリティポリシー | パソナベトナム',
  description:
    '当ウェブサイトにおける個人情報保護方針、利用約款、免責条項について。有限会社パソナベトナムは、個人情報を厳正に管理し、適切な保護体制を維持しています。',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    // canonical
  },
  openGraph: {
    images: ['@/app/favicon.ico'],
    title: 'プライバシーポリシー・セキュリティポリシー | パソナベトナム',
    description:
      '当ウェブサイトにおける個人情報保護方針、利用約款、免責条項について。有限会社パソナベトナムは、個人情報を厳正に管理し、適切な保護体制を維持しています。',
  },
  keywords: [
    'プライバシーポリシー ダナンサポートデスク',
    'サイトポリシー パソナベトナム',
    '個人情報保護',
    'セキュリティポリシー',
    'ウェブサイト利用規約',
    '個人情報管理',
  ],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
