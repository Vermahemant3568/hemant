export default function StoneflowMark({ className = 'h-7 w-7' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
    >
      <path
        d="m5 10 11-6 11 6-11 6L5 10Z"
        fill="currentColor"
        fillOpacity=".42"
      />
      <path
        d="m5 16 11 6 11-6M5 22l11 6 11-6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.4"
      />
    </svg>
  )
}
