import { PropsWithChildren } from 'react'

type Props = PropsWithChildren

export default function Tag(props: Props) {
  const { children } = props
  return (
    <span className='bg-[#FFF0EF] px-2.5 py-1 rounded-full font-bold text-[14px]/[146%] text-[#E0130B] cursor-default'>
      {children}
    </span>
  )
}
