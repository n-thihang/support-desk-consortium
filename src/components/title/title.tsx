import React, { ForwardedRef, forwardRef } from 'react'

const Title = forwardRef(function Title(
  { title }: { title: string },
  ref?: ForwardedRef<HTMLDivElement>
) {
  return (
    <h2
      ref={ref}
      className='font-bold text-[32px]/[146%] xl:text-[56px]/[146%] text-app-black text-center'
    >
      {title}
    </h2>
  )
})

Title.displayName = 'Title'

export default Title
