import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import Image from 'next/image'
import Link from 'next/link'

type Props = {
  // background: string | StaticImport
  logo: string | StaticImport
  name: string
  description: string
  link: string
  logoWidth: number
  logoHeight: number
}

export default function ConsortiumFloatingCard(props: Props) {
  const { logo, name, description, link, logoWidth, logoHeight } = props
  return (
    <>
      {/* <Link
        href={link}
        target='_blank'
        draggable={false}
        className='group w-[296px] flex flex-col items-stretch gap-3 text-left cursor-pointer'
      >
        <div className='relative h-[220px] flex rounded-[14px] overflow-clip'>
          <Image
            src={logo}
            alt={`${name}_company`}
            height={220}
            className='object-cover group-hover:scale-105 transition-transform duration-500'
            draggable={false}
          />
          <div className='absolute bottom-[22px] left-4 right-4 flex justify-center items-center'>
            <Image
              src={logo}
              alt={`${name}_company_logo`}
              height={26}
              className='object-contain'
              draggable={false}
            />
          </div>
        </div>
        <p className='text-[18px]/[146%] text-app-black font-bold'>{name}</p>
        <p className='font-medium text-[16px]/[146%] text-app-gray line-clamp-2 text-ellipsis'>
          {description}
        </p>
      </Link> */}

      <Link
        href={link}
        target='_blank'
        draggable={false}
        className='group w-[296px] flex flex-col items-stretch gap-3 text-left cursor-pointer justify-between'
      >
        <div className='flex-1 bg-white rounded-[14px] px-8 md:px-[42px] py-4 md:py-[36px] flex justify-center items-center cursor-pointer duration-200 group'>
          <div className='transition-transform duration-200 group-hover:scale-105'>
            <Image
              src={logo}
              alt=''
              width={logoWidth}
              height={logoHeight}
              draggable={false}
            />
          </div>
        </div>
        <p className='text-[18px]/[146%] text-app-black font-bold'>{name}</p>
        <p className='font-medium text-[16px]/[146%] text-app-gray line-clamp-2 text-ellipsis'>
          {description}
        </p>
      </Link>
    </>
  )
}
