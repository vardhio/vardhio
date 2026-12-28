/** The logo's nested growth rings, scaled up, with a marigold light travelling round them. */
export function Rings({ className = '', flow = false }: { className?: string; flow?: boolean }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      {[196, 156, 116, 76].map((r) => <circle key={r} cx="200" cy={398 - r} r={r} strokeWidth="14" />)}
      {flow && [196, 116].map((r, i) => (
        <circle key={r} cx="200" cy={398 - r} r={r} pathLength="100" strokeWidth="14" strokeLinecap="round"
          className="flow-arc stroke-marigold" style={{ animationDuration: `${9 - i * 3}s` }} />
      ))}
    </svg>
  )
}

/** The Vardhio mark in motion: marigold flows along the outer ring and the centre dot rolls inside the inner one. */
export function LiveMark({ className = '', onDark = false, label }: { className?: string; onDark?: boolean; label?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <g stroke={onDark ? '#fff' : '#0f6f68'} strokeWidth="8">
        <circle cx="50" cy="50" r="42" />
        <circle cx="50" cy="64" r="28" />
      </g>
      <circle cx="50" cy="50" r="42" pathLength="100" stroke="#f5a524" strokeWidth="8" strokeLinecap="round" className="flow-arc" />
      <circle cx="50" cy="78" r="14" fill="#f5a524" className="flow-dot" />
    </svg>
  )
}
