import LocationIcon from '../location-icon/location-icon'
import Image from 'next/image'
import styles from './index.module.css'
import { CardInformationType } from '../../_constants/card-information'
import Link from 'next/link'
const FloatingCard = ({
  id,
  title,
  location,
  description,
  image,
  customClass,
  cardHeight,
  mapLink,
}: CardInformationType) => {
  return (
    <li
      className={`relative flex ${styles['floating-card']} ${customClass}`}
      data-id={id}
    >
      <div className={`mt-[${cardHeight}vh] mt-[100vh] h-screen`}>
        <Link
          href={mapLink || '#'}
          target='_blank'
          className='pointer-events-auto'
        >
          <div className='relative outline-[#66C61C] outline-4  bg-white p-7.5 rounded-[40px] flex flex-col gap-6 max-w-[500px] overflow-hidden'>
            <div className='bg-[#CCE4FF] flex justify-center'>
              <Image
                src={image || ''}
                alt='map'
                width={420}
                height={280}
                sizes='100vw'
                unoptimized
                className='w-fit h-fit'
              />
            </div>
            <div className='flex flex-col gap-4'>
              <div className='flex items-center text-app-dark-blue font-extrabold text-lg xl:text-2xl border-b border-app-dark-blue'>
                <div className='py-2.5 border-r border-app-dark-blue px-[22.5px]'>
                  {id}
                </div>
                <div className='py-2.5 px-5'>{title}</div>
              </div>
              <div className='flex items-center gap-3'>
                <div className='min-w-max'>
                  {' '}
                  <LocationIcon />
                </div>
                <div className='text-app-dark-blue font-extrabold text-xs xl:text-base'>
                  {location}
                </div>
              </div>
              <p className='text-xs xl:text-base'>{description}</p>
            </div>
          </div>
        </Link>
      </div>
    </li>
  )
}

export default FloatingCard
