'use client'
import MoreCloudComponent from '@/components/common/cloud/clouds'
import SlideshowBanner from '@/components/slideshow-banner/slideshow-banner'
import styles from '../index.module.css'

const NewsDetail = () => {
  return (
    <div>
      <SlideshowBanner />
      <div className='relative noise-background x-pad py-[132px]'>
        <MoreCloudComponent />
        <div
          className={`z-10 bg-white flex flex-col gap-y-9 rounded-3xl ${styles.newsDetailPad}`}
        >
          <p className='relative text-[#E0130B] text-[32px]/[146%] md:text-5xl text-center font-bold mb-6 md:mb-12'>
            <span className='absolute [-webkit-text-stroke:8px_white] [text-fill-color:transparent] [text-shadow:0_4px_1px_rgba(255,0,0,0.2)]'></span>
            <span className='relative'>お知らせ</span>
            <span className='absolute bottom-[-25px] left-1/2 -translate-x-1/2 w-[120px] h-[4px] bg-[#E0130B] rounded-full'></span>
          </p>
          <p className='text-[#E0130B] text-[20px]/[146%] md:text-5xl font-bold'>
            ベトナム/ダナン投資・進出セミナー
          </p>

          <div className='grid auto-rows-auto lg:gap-y-[30px] lg:grid-cols-9 max-w-7xl mx-auto text-base lg:text-xl'>
            <div className='capitalize proxima-semibold text-gray-800'>
              詳細
            </div>
            <div className='detail_content proxima-normal max-h-[100px] lg:max-h-[500px] overflow-y-scroll col-span-8 text-[#5C5C5C] text-[16px]/[146%] mb-8 lg:text-xl font-bold leading-relaxed whitespace-pre-line'>
              ～ベトナム/ダナン市への投資の魅力、進出を検討されている皆様に人事・法律・会計分野の情報をお届けします～
              <br />
              当日は現地ダナン市人民委員会投資局よりダナン市への投資の魅力、
              <br />
              また、この度ダナン市への進出を検討されている企業様に対してのサポートデスクとして設立したコンソーシアム参加企業、
              <br />
              Pasona Tech Vietnam、TMI総合法律事務所ベトナムオフィス、Yamada
              &amp; Partners Vietnamより
              <br />
              ベトナム進出を検討されている企業様が知っておくべき、人事・法律、会計分野の基本情報をお届けいたします。
              <br />
              本セミナーが貴社海外事業拡大のための一助になれば幸いです。
              <br />
              <br />
              ≪セミナー概要≫
              <br />
              日時：2024年6月7日（金） 日本時間16:00～18:00 *開場15:30
              <br />
              会場：東京都港区南青山3-1-30 PASONA SQUARE 16階
              <br />
              費用：無料（事前申し込み制）
              <br />
              定員：50名
              <br />
              備考：同業者の方のご参加はご遠慮くださいますようお願いいたします。
              <br />
              <br />
              ≪プログラム≫
              <br />
              16:00~16:05 開会挨拶
              <br />
              16:05~16:30 ダナン市人民委員会投資局 局長 Huyen Lien Phuong氏
              ダナン市への投資の魅力*
              <br />
              16:30~17:00 TMI総合法律事務所 パートナー弁護士 小林 亮氏
              ベトナムの法律との向き合い方
              <br />
              17:00~17:30 Yamada &amp; Partners Vietnam 公認会計士 前田 章吾氏
              ベトナムにおける会計・税務の基礎*
              <br />
              17:30~17:55 Pasona Tech Vietnam General Director 古谷 誠一
              ベトナムにおける人事・労務について
              <br />
              17:55~18:00 閉会挨拶
              <br />
              *現地よりオンラインにて接続
              <br />
              <br />
              ▼お申込みはこちらから
              <br />
              <br />
              <div className='text-base lg:text-base'>
                URL:{' '}
                <a
                  className='underline'
                  target='_blank'
                  href='https://forms.gle/DEmQh1Nfx7YN6MrT9'
                  rel='noreferrer'
                >
                  https://forms.gle/DEmQh1Nfx7YN6MrT9
                </a>
              </div>
              <br />
              <br />
              【お問合せ】
              <br />
              <br />
              <div className='text-base lg:text-base'>
                Pasona Tech Vietnam Co., Ltd
                <br />
                Email：danang-consortium@pasona.vn
                <br />
              </div>
            </div>

            <div className='capitalize proxima-semibold text-gray-700'>
              住所
            </div>
            <div className='proxima-normal text-[#5C5C5C] text-[16px]/[146%] lg:text-xl font-bold leading-relaxed whitespace-pre-line col-span-8 mb-8 lg:m-0'>
              〒107-8351 東京都港区南青山3-1-30 PASONA SQUARE16階
            </div>

            <div className='capitalize proxima-semibold text-gray-800 text-nowrap'>
              アクセス
            </div>
            <div className='proxima-normal text-[#5C5C5C] text-[16px]/[146%] lg:text-xl font-bold leading-relaxed whitespace-pre-line col-span-8 mb-8 lg:m-0'>
              東京メトロ 表参道駅 A4出口より徒歩5分
              <br />
              東京メトロ 外苑前駅 1a出口より徒歩4分
              <br />
              東京メトロ 青山一丁目駅 1番出口より徒歩13分
              <br />
            </div>

            <div className='capitalize proxima-semibold text-gray-800 pb-1'>
              マップ
            </div>
            <div className='proxima-normal h-[400px] lg:h-[466px] text-gray-800 w-full col-span-8 mb-8 lg:m-0 relative rounded-lg overflow-hidden'>
              <iframe
                src='https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d405.1717985516422!2d139.7155927!3d35.6677824!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188c9e65b324d7%3A0x81b82a23951718d7!2z5pel5pys44CB44CSMTA3LTg1Nzcg5p2x5Lqs6YO95riv5Yy65Y2X6Z2S5bGx77yT5LiB55uu77yR4oiS77yT77yQIOODkeOCveODiiDjgrnjgq_jgqjjgqI!5e0!3m2!1sja!2s!4v1715675014349!5m2!1sja!2s'
                className='w-full h-full'
                loading='lazy'
                title='Event Location Map'
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewsDetail
