type Props = {
  className?: string
  color?: string
}

export default function Birbs(props: Props) {
  const { className = '', color = '#005193' } = props
  return (
    <svg
      width='33'
      height='37'
      viewBox='0 0 33 37'
      fill='none'
      stroke={color}
      strokeLinecap='round'
      strokeLinejoin='round'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M7.98085 8.80819C14.3669 7.02831 21.0055 10.7218 22.7642 17.0866C20.9845 10.7217 24.7415 4.1254 31.1275 2.34553'
        strokeWidth='3.38251'
      />
      <path
        d='M2.02593 28.7014C6.50718 27.4681 11.2478 30.436 12.6076 35.3417C11.269 30.4361 13.8131 25.4613 18.2943 24.2279'
        strokeWidth='2.68744'
      />
    </svg>
  )
}
