import { ScrollText } from 'lucide-react';
import { useAppSelector } from '../../store';

export function WorkflowTimelinePanel() {
  const events = useAppSelector((s) => s.workflow.events);

  return (
    <section
      aria-labelledby="timeline-heading"
      className="rounded-lg border border-border bg-surface p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="timeline-heading" className="inline-flex items-center gap-2 text-base font-semibold text-text">
          <ScrollText className="h-4 w-4 text-accent" aria-hidden="true" />
          Workflow Transition Log
        </h3>
        <span className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 font-mono text-xs text-text-muted">
          {events.length} {events.length === 1 ? 'event' : 'events'}
        </span>
      </div>

      {events.length === 0 ? (
        <p className="mt-3 text-xs text-text-muted">
          No transitions yet. Approve an LPT above to trace the 1:1 voucher, evidence, payment, and SAP integration steps.
        </p>
      ) : (
        <ol className="mt-4 space-y-2.5" aria-live="polite">
          {events.map((event) => (
            <li
              key={event.id}
              className="rounded-md border border-border bg-surface-muted p-3 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full badge-info px-2 py-0.5 font-mono text-[10px] font-semibold">
                    {event.step}
                  </span>
                  <span className="font-mono font-semibold text-text">{event.entityCode}</span>
                  <span className="text-text-muted">by {event.actor}</span>
                </div>
                <time className="font-mono text-text-muted">{event.timestamp}</time>
              </div>
              <p className="mt-1 text-text-muted">{event.detail}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
