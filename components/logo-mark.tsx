export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 12a10 10 0 0 1 17.3-5.6"
        stroke="var(--color-brand-orange)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M24 5.6 24.6 11 19 10"
        stroke="var(--color-brand-orange)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26 20a10 10 0 0 1-17.3 5.6"
        stroke="var(--color-brand-orange)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M8 26.4 7.4 21 13 22"
        stroke="var(--color-brand-orange)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
