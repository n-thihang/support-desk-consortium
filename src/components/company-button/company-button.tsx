import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import UpperRightArrowIcon from '../icons/upper-right-arrow-icon'

const CompanyButton = ({
  companyLogoPath,
  logoWidth,
  logoHeight,
  href,
  buttonTitle,
}: {
  companyLogoPath: string
  logoWidth: number
  logoHeight: number
  href: string
  buttonTitle?: string
}) => {
  return (
    <Link
      href={href}
      target='_blank'
      className='w-[190px] h-[68px] md:w-[340px] md:h-[114px] bg-white rounded-[14px] px-4 md:px-[42px] py-3 md:py-[36px] flex justify-between items-center cursor-pointer hover:shadow-md transition-shadow duration-200 group'
      title={buttonTitle}
    >
      <div className='transition-transform duration-200 group-hover:scale-105'>
        <Image
          src={companyLogoPath}
          alt=''
          width={logoWidth}
          height={logoHeight}
        />
      </div>
      <div className='flex-shrink-0'>
        <UpperRightArrowIcon
          className='
            text-[#5C5C5C]              
            transition-colors duration-200
            group-hover:text-[#E0130B]
          '
        />
      </div>
    </Link>
  )
}

export default CompanyButton
