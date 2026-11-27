import MailIcon from '@/components/icons/mail-icon'
import LocationIcon from '@/components/icons/location-icon'
import NavigationButton from '@/components/navigation-button/navigation-button'
import Image from 'next/image'

const Footer = () => {
  return (
    <footer className='relative min-h-[379px] flex items-end bg-[#FFFCF8] pt-28 xl:pt-0 mt-28 xl:mt-0 footer'>
      <div className='absolute bg-[#CE0000] z-0 w-full h-full  footer-background'></div>
      <div className='z-1 w-full h-full flex flex-col xl:justify-center xl:items-center'>
        <div className='relative flex flex-col xl:flex-row items-start xl:items-end gap-x-24 pb-[60px] xl:pb-12 w-full xl:w-auto gap-y-[60px] xl:gap-y-0 x-pad'>
          <div className='absolute xl:relative scale-[0.6] xl:scale-100 ml-[-8.4%] xl:ml-0 -top-[134%]'>
            <div className='absolute -top-[28.5%] -right-[170%] z-10'>
              <Image
                src='/assets/images/bubble-text.png'
                alt='Text bubble'
                width={470}
                height={239}
                className='drop-shadow-lg'
              />
              <div className='absolute top-0 w-full h-full flex flex-col justify-center items-center gap-4 pb-4'>
                <p className='text-xl font-bold'>
                  ダナン進出をお考えの日本企業様へ
                  <br /> フォームからお問い合わせ
                </p>
                <NavigationButton
                  theme='red'
                  onClick={() => window.open('/form', '_blank')}
                >
                  お気軽にご相談ください！
                </NavigationButton>
              </div>
            </div>
            <Image
              src='/assets/images/vietnamese-girl.png'
              alt='Vietnamese girl'
              width={216}
              height={323}
              className='relative z-20'
            />
          </div>
          <div className='flex flex-col'>
            <div className='text-white text-[32px] font-bold mb-5'>
              お問い合わせ先
            </div>
            <div className='flex flex-col gap-y-3'>
              <div className='flex gap-x-3'>
                <MailIcon />
                <p className='text-white'>danang-consortium@pasona.vn</p>
              </div>
              <div className='flex gap-x-3'>
                <LocationIcon />
                <p className='text-white'>
                  243 Phan Dang Luu Street, Khue Trung Ward, <br />
                  Da Nang City, Vietnam.
                </p>
              </div>
            </div>
          </div>
          {/* <div>
            <button
              type='button'
              onClick={() => window.open('/policy', '_self')}
              className='cursor-pointer'
            >
              <p className='text-white font-bold underline'>
                サイトポリシー&プライバシーポリシー
              </p>
            </button>
          </div> */}
        </div>
        <div className='border-t border-[rgba(234,234,234,0.50)] w-full h-[1px]'></div>
        <div className='w-full flex flex-col items-center p-8 x-pad gap-3'>
          <button
            type='button'
            onClick={() => window.open('/policy', '_blank')}
            className='cursor-pointer inline-block w-fit'
          >
            <p className='text-white font-bold underline'>
              サイトポリシー&プライバシーポリシー
            </p>
          </button>
          <p className='text-[#EAEAEA] text-base'>
            Copyright © 2025 - PASONA VIETNAM CO., LTD.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
