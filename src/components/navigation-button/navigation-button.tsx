import { MouseEventHandler, PropsWithChildren } from 'react'

import TopRight from '@/components/svgs/top-right'

type Props = PropsWithChildren<{
  /**
   * `red` is is normal red background
   *
   * `white` is is normal white background
   *
   * @see {@link styles}
   */
  theme: 'red' | 'white'
  title?: string
  disabled?: boolean
  onClick?: MouseEventHandler<HTMLButtonElement>
  className?: string
}>

export default function NavigationButton(props: Props) {
  const { theme, children, title, disabled, onClick, className } = props

  const colorClass = styles[theme]

  return (
    <button
      type='button'
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={`flex flex-row gap-6 justify-center items-center 
xl:px-8 xl:py-4 rounded-[135px] border-[1px] disabled:opacity-30 cursor-pointer px-6 py-3
${colorClass} transition-colors duration-300 ${className}`}
    >
      <p className='font-bold text-[16px]/[146%] xl:text-[20px]/[146%]'>
        {children}
      </p>
      <div className='w-8 h-8 relative'>
        <div className='absolute animate-top-right-arrow'>
          <TopRight />
        </div>
      </div>
    </button>
  )
}

const styles = {
  red: 'border-app-red bg-app-red text-white hover:bg-white hover:text-app-red',
  white: 'border-white bg-white text-app-red hover:bg-app-red hover:text-white',
}
