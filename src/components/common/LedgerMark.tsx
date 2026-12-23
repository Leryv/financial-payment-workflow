interface LedgerMarkProps {
  className?: string;
}

/**
 * Minimal flat geometric SVG ledger mark representing
 * ruled document lines and a single amber control rule.
 */
export function LedgerMark({ className = 'h-6 w-6' }: LedgerMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="3"
        width="20"
        height="18"
        rx="2"
        stroke="rgba(255,255,255,0.85)"
        strokeWidth="1.5"
      />
      <line x1="2" y1="7.5" x2="22" y2="7.5" stroke="#F59E0B" strokeWidth="1.75" />
      <line x1="6" y1="12" x2="11" y2="12" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" />
      <line x1="13.5" y1="12" x2="18" y2="12" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
      <line x1="6" y1="16" x2="11" y2="16" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
      <line x1="13.5" y1="16" x2="18" y2="16" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" />
    </svg>
  );
}
