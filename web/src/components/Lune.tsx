// Lune, the museum's guide: a round moon with a stopwatch crown. Original drawing.
export function Lune({ size = 140, label, className }: { size?: number; label?: string; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <circle cx="50" cy="54" r="40" fill="#f7d774" />
      <circle cx="30" cy="70" r="7" fill="#e9c35c" />
      <circle cx="72" cy="72" r="5" fill="#e9c35c" />
      <circle cx="72" cy="36" r="6" fill="#e9c35c" />
      <rect x="42" y="6" width="16" height="12" rx="3" fill="#fff6d8" />
      <circle cx="38" cy="48" r="5" fill="#070d2b" />
      <circle cx="62" cy="48" r="5" fill="#070d2b" />
      <path d="M38 64q12 10 24 0" stroke="#070d2b" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  )
}
