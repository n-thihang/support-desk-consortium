import gsap from 'gsap'
import { useEffect } from 'react'

import useElementRef from '@/hooks/useElementRef'
import Left from '@/components/svgs/left'
import Right from '@/components/svgs/right'

import PaginationButton from '../pagination-button/pagination-button'

type Props = {
  maxPage: number
  /** zero-based indexed page */
  page: number
  onPage: (page: number) => void
}

export default function Pagination(props: Props) {
  const { maxPage, page, onPage } = props

  const container = useElementRef<HTMLDivElement>()

  const pageBtns = []
  for (let i = 0; i < maxPage; ++i) {
    const isCurrentPage = i == page
    pageBtns.push(
      <PaginationButton
        label={(i + 1).toString()}
        fixed
        title={`page ${i}`}
        disabled={isCurrentPage}
        className='pagination-buttons'
        onClick={() => onPage(i)}
      />
    )
  }

  useEffect(() => {
    gsap.fromTo(
      '.pagination-buttons',
      { scale: 0 },
      {
        scale: 1,
        stagger: 0.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: container.current,
          start: 'top bottom-=42',
          end: `bottom bottom-=${42 + 64}`,
          scrub: true,
        },
      }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div ref={container} className='flex flex-row gap-4'>
      <PaginationButton
        label={<Left />}
        title='left'
        disabled={page == 0}
        className='pagination-buttons cursor-pointer'
        onClick={() => onPage(page - 1)}
      />

      {...pageBtns}

      <PaginationButton
        label={<Right />}
        title='right'
        disabled={page == maxPage - 1}
        className='pagination-buttons cursor-pointer'
        onClick={() => onPage(page + 1)}
      />
    </div>
  )
}
