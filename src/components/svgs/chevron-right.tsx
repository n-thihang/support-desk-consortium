type Props = {
  className?: string
  color?: string
}

export default function ChevronRight(props: Props) {
  const { className = '', color = 'white' } = props
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke={color}
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path d='M9 5.5L16 12.5L9 19.5' />
    </svg>
  )
}
