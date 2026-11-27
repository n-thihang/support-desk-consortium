import React from 'react'
import { CloudComponent } from './cloud'

const MoreCloudComponent = () => {
  return (
    <div>
      <div className='absolute -top-10 right-1/6'>
        <CloudComponent
          colorVariant='light'
          parallaxSpeed={0.9}
          responsiveWidth='w-[183px] md:w-[365px]'
        />
      </div>
      <div className='absolute top-18 left-1/7'>
        <CloudComponent
          color='#E8F7FE'
          parallaxSpeed={0.85}
          responsiveWidth='w-[231px] md:w-[365px]'
        />
      </div>
      <div className='absolute z-[100] top-32 left-1/6'>
        <CloudComponent
          colorVariant='light'
          parallaxSpeed={0.8}
          responsiveWidth='w-[122px] md:w-[244px]'
        />
      </div>
    </div>
  )
}

export default MoreCloudComponent
