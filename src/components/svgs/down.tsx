type Props = {
  className?: string
  color?: string
}
export default function DownSvg(props: Props) {
  const { className = '', color = '#2F2F2F' } = props
  return (
    <svg
      width='14'
      height='23'
      viewBox='0 0 14 23'
      fill='none'
      stroke={color}
      strokeWidth='2.25'
      strokeLinecap='round'
      strokeLinejoin='round'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path d='M7 21.625L12.625 16M7 21.625L1.375 16M7 21.625V1.375' />
    </svg>
  )
}
