import { ForwardedRef, forwardRef } from 'react'
import Link from 'next/link'
import Tag from '../tag/tag'

type Props = {
  date: Date
  tag: string
  title: string
  content: string
  className?: string
  link?: string
}

const formatter = Intl.NumberFormat('en-US', { minimumIntegerDigits: 2 })

const NotificationItem = forwardRef(function NotificationItem(
  props: Props,
  ref: ForwardedRef<HTMLDivElement>
) {
  const { date, tag, title, content, className, link } = props

  const dateString = [
    date.getFullYear(),
    formatter.format(date.getMonth() + 1),
    formatter.format(date.getDate()),
  ].join('.')

  const cardContent = (
    <>
      <div className='flex flex-row gap-5'>
        <p className='font-medium text-[16px]/[156%] text-app-gray cursor-default'>
          {dateString}
        </p>
        <Tag>{tag}</Tag>
      </div>
      <p className='font-bold text-base xl:text-[24px]/[146%] text-app-black group-hover:text-app-red transition-colors duration-300 line-clamp-1 text-ellipsis'>
        {title}
      </p>
      <p className='font-medium text-sm xl:text-[16px]/[146%] text-app-gray line-clamp-2 text-ellipsis'>
        {content}
      </p>
      <div className='absolute w-full bottom-[-1px] h-[1px] bg-app-red scale-0 transform group-hover:scale-100 transition-transform duration-300' />
    </>
  )

  const classNameString = `group flex flex-col gap-3 text-left pb-6 border-b-[1px] border-app-light-gray relative ${className} cursor-pointer`

  if (link) {
    return (
      <Link
        href={link}
        target='_blank'
        className={classNameString}
        ref={ref as unknown as ForwardedRef<HTMLAnchorElement>}
      >
        {cardContent}
      </Link>
    )
  }

  return (
    <div ref={ref} className={classNameString}>
      {cardContent}
    </div>
  )
})

export default NotificationItem
