import LocationIcon from './location-icon'
import Image from 'next/image'
import styles from './index.module.css'
import { CardInformationType } from './card-infomation'
const FloatingCard = ({
  id,
  title,
  location,
  description,
  image,
}: CardInformationType) => {
  return (
    <li className={`relative ${styles['floating-card']}`}>
      <div className='mt-[300vh] h-screen'>
        <div className='relative outline-[#66C61C] outline-4  bg-white p-10 rounded-[40px] flex flex-col gap-6 max-w-[500px] overflow-hidden '>
          <Image
            src={image}
            alt='map'
            width={0}
            height={0}
            sizes='100vw'
            unoptimized
            className='w-full h-full'
          />
          <div className='flex flex-col gap-4'>
            <div className='flex items-center text-app-dark-blue font-extrabold text-2xl border-b border-app-dark-blue'>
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
              <div className='text-app-dark-blue font-extrabold text-base'>
                {location}
              </div>
            </div>
            <p>{description}</p>
          </div>
        </div>
      </div>
    </li>
  )
}

export default FloatingCard
