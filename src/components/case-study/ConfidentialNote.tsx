import { ShieldCheck } from 'lucide-react';

interface ConfidentialNoteProps {
  note: string;
}

export function ConfidentialNote({ note }: ConfidentialNoteProps) {
  return (
    <aside
      role="note"
      aria-label="Confidentiality note"
      className="flex items-start gap-3 rounded-lg border border-border bg-surface-muted p-4 text-sm text-text-muted"
    >
      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
      <p>{note}</p>
    </aside>
  );
}
