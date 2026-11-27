'use client'

import gsap from 'gsap'
import { useEffect, useState } from 'react'

import useElementRef from '@/hooks/useElementRef'
import NotificationItem from '../common/notification-item/notification-item'
import Pagination from '../common/pagination/pagination'
import WaveEffect from '../common/wave-effect/wave-effect'
import Title from '../title/title'

export default function NotificationSection() {
  const [page, setPage] = useState(0)

  const title = useElementRef<HTMLParagraphElement>()
  const notificationsContainer = useElementRef<HTMLDivElement>()

  useEffect(() => {
    gsap.fromTo(
      title.current,
      { opacity: 0, translateY: 100 },
      {
        opacity: 1,
        translateY: 0,
        scrollTrigger: {
          trigger: title.current,
          start: `top bottom-=${64}`,
          end: `bottom bottom-=${64 + 128}`,
          scrub: true,
        },
      }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const tween = gsap.fromTo(
      '.notification-items',
      { opacity: 0, translateY: 96 },
      // { skewY: '10deg', translateY: 128 },
      {
        opacity: 1,
        translateY: 0,
        // skewY: '0deg',
        // translateY: 0,
        stagger: 0.2,
        scrollTrigger: {
          trigger: notificationsContainer.current,
          start: `top bottom-=${64}`,
          end: `bottom bottom-=${256}`,
          scrub: true,
        },
      }
    )

    // Recreate tween when change page
    return () => {
      tween.kill()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page])

  const items = notificaitons.pages[page]!

  return (
    <div className='section bg-[#FFFCF8] flex flex-col items-center relative y-pad'>
      <div
        id='notification-section'
        className='flex flex-col gap-12 items-center x-pad'
      >
        <Title title='お知らせ' ref={title} />
        <div
          ref={notificationsContainer}
          className='grid grid-cols-1 grid-rows-4 lg:grid-cols-2 lg:grid-rows-2 gap-x-[60px] gap-y-6 overflow-hidden'
        >
          {items.map((item, index) => (
            <NotificationItem
              key={index}
              className='notification-items'
              {...item}
            />
          ))}
        </div>
        <Pagination
          maxPage={notificaitons.maxPage}
          page={page}
          onPage={setPage}
        />
      </div>

      <WaveEffect
        height={181}
        numberOfWave={3}
        constSetup={[
          { variant: 0, width: 669, x: -48, y: 0 },
          { variant: 1, width: 369, x: 1561, y: 1 },
          { variant: 2, width: 329, x: 1233, y: 14 },
        ]}
        className='absolute bottom-14 z-10 hidden xl:block'
      />
      <WaveEffect
        // height={181}
        numberOfWave={3}
        constSetup={[
          { variant: 0, width: 206, x: 0, y: 0 },
          { variant: 1, width: 114, x: 330, y: 0 },
          { variant: 2, width: 100, x: 240, y: 0 },
        ]}
        className='absolute bottom-24 xl:bottom-14 z-10 xl:hidden'
      />
    </div>
  )
}

const notificaitons = {
  maxPage: 2,
  pages: [
    [
      {
        date: new Date(2026, 2, 22),
        tag: 'プレスリリース',
        title:
          'VIETNAM WEB CONSULTING CO., LTD（VWC）、ダナン（ベトナム）進出サポートデスクに共同企業として参画',
        content:
          '\
Vietnam Web Consulting Co., Ltd（所在地：5F., Saigon Finance Center Building, No.9 Dinh Tien Hoang Street,  Sai Gon Ward, Ho Chi Minh City, Vietnam）が、2026年3月より共同企業としてダナン（ベトナム）進出サポートデスクに参画したことをお知らせいたします。\
日本企業のダナン進出において、法人設立から事業の円滑な運用に向け、特にWEBマーケティングからサポートしてまいります。',
        link: '/news-detail/6',
      },
      {
        date: new Date(2025, 2, 25),
        tag: 'プレスリリース',
        title: '社名変更のお知らせ（Pasona Vietnam Co., Ltd.）',
        content:
          '\
このたび3月25日付けで社名を下記のように改称いたしましたのでお知らせ申し上げます。\n\
旧社名：Pasona Tech Vietnam Co., Ltd.\n\
新社名：Pasona Vietnam Co., Ltd.\n\
これを機に社員一同、新たな気持ちで更なる発展に向け尽力してまいる所存でございます。\n\
何卒、今後とも変わらぬご指導ご鞭撻を賜りますようお願い申し上げます。',
        link: '/news-detail/5',
      },
      {
        date: new Date(2024, 11, 19),
        tag: 'プレスリリース',
        title:
          'TMI ホーチミンオフィス（ダナン・デスク）、ベトナム中部進出日系企業に対する個別法律相談会を実施',
        content:
          '\
TMI ホーチミンオフィス（ダナン・デスク）が、外務省日本企業支援業務委託事業として、ベトナム中部進出日系企業に対する個別法律相談会を実施いたしました。\n\
\n\
〈実施日時及び概要〉\n\
2024.09.18 法律セミナー\n\
・外務省の在外公館弁護士活用事業として、ベトナム中部で活躍する日本企業関係者を対象とした法律セミナーと個別法律相談会を実施いたしました。\n\
\n\
2024.10.17 法律相談会\n\
・外務省の在外公館弁護士活用事業として、ベトナム中部で活躍する日本企業関係者を対象とした個別法律相談会を実施いたしました。',
        link: '/news-detail/4',
      },
      {
        date: new Date(2024, 8, 16),
        tag: 'プレスリリース',
        title:
          'OKBグループ（大垣共立銀行、OKBコンサルティングベトナム）、ダナン（ベトナム）進出サポートデスクに共同企業として参画',
        content:
          '\
OKB Consulting Vietnam Co.,Ltd. （所在地：Unit 2.11, 2nd Floor, CornerStone Building 16 Phan Chu Trinh Street, Phan Chu Trinh Ward, Hoan Kiem District, Hanoi）が、2024年9月より共同企業としてダナン（ベトナム）進出サポートデスクに参画したことをお知らせいたします。\n\
日本企業のダナン進出において、法人設立から事業の円滑な運用に向け、特に金融面からサポートしてまいります。',
        link: '/news-detail/3',
      },
    ],
    [
      {
        date: new Date(2024, 8, 10),
        tag: 'プレスリリース',
        title:
          'NIPPON EXPRESS（VIETNAM）、ダナン（ベトナム）進出サポートデスクに共同企業として参画',
        content:
          '\
NIPPON EXPRESS（VIETNAM）CO.,LTD.（所在地：R. 5.2-5.3 ETOWN, 364 Cong Hoa Street, Tan Binh District, Ho Chi Minh City、以下 NIPPON EXPRESS（VIETNAM））が、2024年9月より共同企業としてダナン（ベトナム）進出サポートデスクに参画したことをお知らせいたします。\n\
日本企業のダナン進出において、法人設立から事業の円滑な運用に向け、特に物流面からサポートしてまいります。',
        link: '/news-detail/2',
      },
      {
        date: new Date(2024, 4, 20),
        tag: 'プレスリリース',
        title: 'ベトナム/ダナン投資・進出セミナー',
        content:
          '\
～ベトナム/ダナン市への投資の魅力、進出を検討されている皆様に人事・法律・会計分野の情報をお届けします～\n\
当日は現地ダナン市人民委員会投資局よりダナン市への投資の魅力、\n\
また、この度ダナン市への進出を検討されている企業様に対してのサポートデスクとして設立したコンソーシアム参加企業、\n\
Pasona Tech Vietnam、TMI総合法律事務所ベトナムオフィス、Yamada & Partners Vietnamより\n\
ベトナム進出を検討されている企業様が知っておくべき、人事・法律、会計分野の基本情報をお届けいたします。\n\
本セミナーが貴社海外事業拡大のための一助になれば幸いです。',
        link: '/news-detail/1',
      },
    ],
  ],
}
