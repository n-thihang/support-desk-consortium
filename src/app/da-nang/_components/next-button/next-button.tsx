const NextButton = ({ customClass }: { customClass?: string }) => {
  return (
    <svg
      width='56'
      height='56'
      viewBox='0 0 56 56'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={`cursor-pointer group ${customClass}`}
    >
      <rect
        className='fill-white hover:fill-[#E0130B] transition-colors duration-300 group-hover:fill-[#E0130B]'
        width='56'
        height='56'
        rx='28'
      />
      <path
        d='M27.8958 38.0483L36.5697 31.7077M27.8958 38.0483L19.2219 31.7077M27.8958 38.0483V15.2222'
        className='stroke-[#E0130B] hover:stroke-white transition-colors duration-300 group-hover:stroke-white'
        strokeWidth='2.55652'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default NextButton
