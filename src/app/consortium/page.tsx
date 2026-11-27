import React from 'react'
import Image from 'next/image'

import CompanyButton from '@/components/company-button/company-button'
import SlideshowBanner from '@/components/slideshow-banner/slideshow-banner'
import styles from './index.module.css'
import MoreCloudComponent from '@/components/common/cloud/clouds'
const ConsortiumPage = () => {
  const clientCompanyList = [
    {
      logoPath: '/assets/images/tmi-associates-logo.png',
      logoWidth: 49,
      logoHeight: 40,
      href: 'https://www.tmi.gr.jp',
      buttonTitle: 'TMI総合法律事務所',
    },
    {
      logoPath: '/assets/images/yamada-&-partners-logo.png',
      logoWidth: 109,
      logoHeight: 36,
      href: 'https://www.yamada-partners.jp/office',
      buttonTitle: '山田&パートナーズ',
    },
    {
      logoPath: '/assets/images/nippon-express-logo.png',
      logoWidth: 168,
      logoHeight: 30,
      href: 'https://www.nipponexpress-holdings.com/ja/',
      buttonTitle: '日本通運',
    },
    {
      logoPath: '/assets/images/okb-logo.png',
      logoWidth: 69,
      logoHeight: 40,
      href: 'https://www.okb.co.jp/company/management/foreign-support/#hanoi',
      buttonTitle: '大垣共立銀行',
    },
    {
      logoPath: '/assets/images/vwc-logo.png',
      logoWidth: 121,
      logoHeight: 40,
      href: 'https://vnweb-consulting.com/',
      buttonTitle: 'VWCジャパン',
    },
  ]

  const reasonList = [
    {
      image: 'accounting-card-image.png',
      // englishTitle: 'Accounting',
      japaneseTitle: '会計',
      content: `税務申告や年次決算など、現地の制度に準拠した
        正確な会計処理を支援`,
    },
    {
      image: 'legal-card-image.png',
      // englishTitle: 'Legal',
      japaneseTitle: '法務',
      content: `法人設立や契約書レビューなど、ベトナムの法制度
      に対応した法的支援を提供`,
    },
    {
      image: 'human-resources-card-image.png',
      // englishTitle: 'Human Resources',
      japaneseTitle: '人事',
      content: `現地人材の採用から日本人駐在員の調整まで、
      幅広くサポート`,
    },
    {
      image: 'logistics-card-image.png',
      // englishTitle: 'Logistics',
      japaneseTitle: '物流',
      content: `設備・製品の輸出入、通関書類など、円滑な物流
      業務を構築`,
    },
    {
      image: 'information-technology-card-image.png',
      // englishTitle: 'Information Technology',
      japaneseTitle: 'IT/DX ',
      content: `業務システムの導入やセキュリティ対策など、
        IT基盤の構築と運用を支援`,
    },
    {
      image: 'finance-card-image.png',
      // englishTitle: 'Finance',
      japaneseTitle: '金融',
      content: `資金繰り・予算管理・財務戦略の立案など、企業の
      経営基盤を支援`,
    },
    {
      image: 'web-marketing-card-image.png',
      // englishTitle: 'Finance',
      japaneseTitle: 'WEBマーケティング',
      content: `戦略コンサルティング・WEB広告運用・SNS運用・
        KOLマーケティング・SEO・MEO対策・
        ウェブサイト制作・LP制作・デザイン・動画撮影・
        AI導入・業務自動化支援`,
    },
  ]

  return (
    <div>
      <SlideshowBanner />
      <div
        className={`relative noise-background flex flex-col items-center ${styles.consortiumYPad} gap-[100px]`}
      >
        <MoreCloudComponent />
        <div className='flex flex-col items-center gap-14'>
          <p className='text-[#2F2F2F] text-[32px]/[146%] md:text-5xl font-bold'>
            本コンソーシアムについて
          </p>
          <p className='text-[#2F2F2F] text-sm md:text-2xl font-semibold text-center px-4'>
            本コンソーシアムは、ダナン市に進出を検討されている{' '}
            <br className='block lg:hidden' />
            日本企業様への <br />
            法律・会計・人事・物流・金融・IT・Webマーケティング{' '}
            <br className='block lg:hidden' />
            分野のご支援のために組成したコンソーシアムです。
          </p>
          <div className='flex flex-col items-center gap-8'>
            <p className='text-[#E0130B] text-[20px]/[146%] md:text-[32px] font-bold'>
              主宰企業
            </p>
            <div>
              <CompanyButton
                companyLogoPath='/assets/images/pasona-logo.png'
                logoWidth={172}
                logoHeight={34}
                href='https://pasona.vn/'
                buttonTitle='パソナグループ'
              />
            </div>
          </div>

          <div className='flex flex-col items-center gap-8'>
            <p className='text-[#E0130B] text-[20px]/[146%] md:text-[32px] font-bold'>
              共同企業
            </p>
            <div className='grid grid-cols-2 gap-8'>
              {clientCompanyList.map((company, index) => (
                <div
                  key={index}
                  className={
                    clientCompanyList.length % 2 !== 0 &&
                    index === clientCompanyList.length - 1
                      ? 'col-span-2 flex justify-center'
                      : ''
                  }
                >
                  <CompanyButton
                    companyLogoPath={company.logoPath}
                    logoWidth={company.logoWidth}
                    logoHeight={company.logoHeight}
                    href={company.href}
                    buttonTitle={company.buttonTitle}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div
          className={`z-10 bg-white flex flex-col gap-y-[60px] rounded-3xl ${styles.consortiumDetailPad}`}
        >
          <div>
            <p className='text-[#E0130B] text-[24px]/[146%] md:text-[32px] font-bold text-center'>
              日本企業のベトナム・ダナン進出をトータルサポート
            </p>
            <div className='text-[16px] text-[#2F2F2F] font-semibold whitespace-break-spaces text-center space-y-7 mt-5'>
              {/* h-80 overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-50 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:hover:bg-gray-300 */}
              <div>
                ベトナム・ダナン市では、税制の優遇をはじめ、ダナン・ハイテクパークに進出する企業への土地のリース料免除（※）など、
                <br />
                外資企業の誘致に向けた強い発信を続けています。
              </div>
              <div>
                ダナン市IPA（投資促進支援委員会）はそうした中、日本語で対応可能なジャパンデスクを設けており、
                <br />
                日本企業による投資の促進に特に注力しています。
                <br />
              </div>
              <div>
                パソナグループは2019年にダナン市と「企業進出、人材育成・就職、観光促進」に関するMOUを締結。
                <br />
                2023年12月の再締結を通じて、今後の更なる連携を図っています。
                <br />
              </div>
              <div>
                この度、パソナグループ傘下のパソナベトナムは、複数社の共同企業とコンソーシアムを組成し、
                <br />
                日本企業のダナン進出において、法人設立から事業の円滑な運用に向け、
                <br />
                法律・会計・人事・物流・金融・IT・Webマーケティング分野など多方面から総合的にサポートしてまいります。
              </div>
              <div>
                なお、本取り組みはダナン市IPA（投資促進支援委員会）協力のもと、
                <br />
                法人設立に関する相談や現地の不動産に関する情報提供等も行ってまいります。
              </div>
              <div>
                ※ベトナム国内に3つあるハイテクパークの一つとして2010年に設立。当該エリアへの入居や土地のリース料免除には各種条件あり。
              </div>
            </div>
          </div>
          <p className='relative text-[#E0130B] text-[32px] md:text-5xl text-center font-bold '>
            <span className='absolute [-webkit-text-stroke:14px_#fff] [-webkit-text-fill-color:transparent] inline-block [filter:drop-shadow(0_3px_1px_rgba(255,0,0,0.2))]'>
              ご支援内容
            </span>
            <span className='relative'>ご支援内容</span>
          </p>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-y-10 gap-x-16'>
            {reasonList.map((reason, index) => (
              <div
                key={index}
                className={
                  reasonList.length % 2 !== 0 && index === reasonList.length - 1
                    ? 'lg:col-span-2 lg:flex lg:justify-center'
                    : ''
                }
              >
                <div className='w-[360px] md:w-[420px] flex flex-col items-center text-center gap-4 pb-5 mx-auto'>
                  <Image
                    src={`/assets/images/${reason.image}`}
                    alt=''
                    width={0}
                    height={0}
                    sizes='100vw'
                    className='w-full h-full'
                    unoptimized
                  />
                  {/* <p className='text-[#5C5C5C80] text-2xl font-semibold'>
                    {reason.englishTitle}
                  </p> */}
                  <div>
                    <p className='text-[#2F2F2F] text-[27.56px]/[146%] md:text-[32px] font-bold leading-8 mb-3'>
                      {reason.japaneseTitle}
                    </p>
                    <p className='text-[#2F2F2F] text-[13.78px]/[146%] md:text-[16px] font-bold whitespace-break-spaces'>
                      {reason.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConsortiumPage
