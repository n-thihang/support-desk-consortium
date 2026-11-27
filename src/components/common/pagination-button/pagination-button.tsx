import { MouseEventHandler, ReactNode } from 'react'

type Props = {
  label: ReactNode
  fixed?: boolean
  title?: string
  disabled?: boolean
  className?: string
  onClick?: MouseEventHandler<HTMLButtonElement>
}

export default function PaginationButton(props: Props) {
  const { label, fixed, title, disabled, className, onClick } = props
  return (
    <button
      type='button'
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={
        'flex justify-center items-center border-[1px] \
border-app-red bg-app-red text-white cursor-pointer disabled:cursor-auto \
hover:enabled:bg-transparent hover:enabled:text-app-red \
transition-colors duration-300 \
text-[18px] enabled:opacity-50 opacity-100 ' +
        (fixed ? 'w-[42px] h-[42px] ' : 'px-6 py-3 ') +
        className
      }
    >
      {label}
    </button>
  )
}
