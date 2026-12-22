interface LogoProps {
  inverted?: boolean;
  className?: string;
}

export function Logo({ inverted = false, className = '' }: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative h-9 w-9 shrink-0 flex items-center justify-center bg-gold-fill/10 border border-gold/50">
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M6 27V9L18 20L30 9V27"
            stroke={inverted ? '#f8fafc' : 'currentColor'}
            strokeWidth="2.8"
            strokeLinecap="square"
            strokeLinejoin="miter"
            className={inverted ? '' : 'text-primary'}
          />
          <path
            d="M12 27L18 21L24 27"
            stroke="#2f6f6a"
            strokeWidth="2.6"
            strokeLinecap="square"
          />
          <rect x="16.5" y="6" width="3" height="3" fill="#2f6f6a" />
        </svg>
      </div>
      <div className="leading-none">
        <div
          className={`font-display text-[17px] font-semibold tracking-tight ${
            inverted ? 'text-white' : 'text-primary'
          }`}
        >
          Meridian{' '}
          <span className={inverted ? 'text-[#8cc9c2]' : 'text-gold'}>Trade</span>
        </div>
        <div
          className={`mt-1 text-[9px] font-extrabold uppercase tracking-[0.2em] ${
            inverted ? 'text-slate-400' : 'text-muted'
          }`}
        >
          Global Trade Advisory
        </div>
      </div>
    </div>
  );
}
