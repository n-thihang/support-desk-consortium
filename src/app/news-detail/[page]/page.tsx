'use client'
import { useParams } from 'next/navigation'
import Image from 'next/image'

import SlideshowBanner from '@/components/slideshow-banner/slideshow-banner'
import { useEffect, useState } from 'react'
import MoreCloudComponent from '@/components/common/cloud/clouds'
import styles from '../index.module.css'

const NewsDetail = () => {
  const { page } = useParams()

  //eslint-disable-next-line
  const [data, setData] = useState<any>(null)
  useEffect(() => {
    const fetchData = async () => {
      const data = await fetch(`/data/${page}.json`)
      const dataJson = await data.json()
      setData(dataJson)
      //   console.log(data)
    }
    fetchData()
  }, [page])
  return (
    <div>
      <SlideshowBanner />
      <div className='relative -z-10 noise-background x-pad py-[132px]'>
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
            {/* TMI
            ホーチミンオフィス（ダナン・デスク）、ベトナム中部進出日系企業に対する個別法律相談会を実施
            詳細 */}
            {data?.title}
          </p>
          <p className='text-[#5C5C5C] text-[16px]/[146%] md:text-xl font-bold leading-relaxed whitespace-pre-line'>
            {/* TMI
            ホーチミンオフィス（ダナン・デスク）が、外務省日本企業支援業務委託事業として、ベトナム中部進出日系企業に対する個別法律相談会を実施いたしました。 */}
            {data?.description}
          </p>
          {data?.img && (
            <Image
              src={data.img}
              alt={data?.title || 'News image'}
              width={1024}
              height={466}
              className='rounded-[14px] w-full h-[400px] md:h-[466px] object-cover'
            />
          )}
          {data?.header &&
            data?.content &&
            (() => {
              const headerKeys = Object.keys(data.header).sort()
              return headerKeys.map(key => {
                const index = key.replace('header_', '')
                const contentKey = `content_${index}`
                const headerText = data.header[key]
                const contentText = data.content[contentKey]

                return (
                  <div key={key} className='flex flex-col gap-y-4'>
                    {headerText && (
                      <p className='text-[#E0130B] text-[20px]/[146%] md:text-xl font-bold underline'>
                        {headerText}
                      </p>
                    )}
                    {contentText && (
                      <p className='text-[#5C5C5C] text-[16px]/[146%] md:text-xl font-bold leading-relaxed whitespace-pre-line'>
                        {contentText}
                      </p>
                    )}
                  </div>
                )
              })
            })()}
        </div>
      </div>
    </div>
  )
}

export default NewsDetail
