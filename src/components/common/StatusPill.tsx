import type { ReactNode } from 'react';

export type StatusPillTone = 'neutral' | 'amber' | 'blue' | 'cyan' | 'green' | 'red';

interface StatusPillProps {
  tone?: StatusPillTone;
  children: ReactNode;
  className?: string;
}

export function StatusPill({ tone = 'neutral', children, className = '' }: StatusPillProps) {
  const toneClass = tone === 'neutral' ? '' : `status-pill--${tone}`;
  return (
    <span className={`status-pill ${toneClass} ${className}`}>
      <span className="status-pill-dot" aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}
