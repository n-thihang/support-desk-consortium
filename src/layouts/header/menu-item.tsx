import { MouseEventHandler } from 'react'

import ChevronRight from '@/components/svgs/chevron-right'

type ButtonMenuItem = {
  href?: never
  onClick: MouseEventHandler<HTMLButtonElement>
  target?: never
}

type NavMenuItem = {
  href: string
  onClick?: never
  target?: string
}

type Props = {
  label: string
  separator?: boolean
} & (ButtonMenuItem | NavMenuItem)

export default function MenuItem(props: Props) {
  const { label, href, separator, onClick, target } = props

  const itemClass =
    'w-full h-12 px-4 flex flex-row justify-between items-center \
font-bold text-[14px]/[146%] text-app-red cursor-pointer' +
    (separator ? ' border-b-[1px] border-app-light-gray' : '')

  return !!href ? (
    <a
      href={href}
      target={target}
      rel='noopener noreferrer'
      className={itemClass}
    >
      {label}
      <ChevronRight />
    </a>
  ) : (
    <button type='button' title={label} onClick={onClick} className={itemClass}>
      {label}
      <ChevronRight />
    </button>
  )
}
