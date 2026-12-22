import { AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  resetAndClearMockData,
  useAppDispatch,
  useAppSelector,
} from '../../store';

interface WorkflowToolbarProps {
  simulationDisclaimer: string;
  omittedBranchesNote: string;
}

export function WorkflowToolbar({
  simulationDisclaimer,
  omittedBranchesNote,
}: WorkflowToolbarProps) {
  const dispatch = useAppDispatch();
  const lpts = useAppSelector((s) => s.workflow.lpts);
  const vouchers = useAppSelector((s) => s.workflow.vouchers);
  const validationError = useAppSelector((s) => s.workflow.validationError);
  const actionNotice = useAppSelector((s) => s.workflow.actionNotice);

  const approvedCount = lpts.filter((doc) => doc.approvalState === 'approved').length;
  const integratedCount = vouchers.filter((v) => v.sapState === 'integrated').length;
  const invariantOk = approvedCount === vouchers.length;

  return (
    <div className="space-y-4">
      <div
        role="note"
        aria-label="Simulation and confidentiality disclaimers"
        className="space-y-1 rounded-lg border border-accent/40 bg-surface-muted px-4 py-3 text-sm text-text"
      >
        <p className="font-medium">{simulationDisclaimer}</p>
        <p className="text-xs text-text-muted">{omittedBranchesNote}</p>
      </div>

      <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono font-semibold ${
              invariantOk ? 'badge-success' : 'badge-danger'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Approved LPTs: {approvedCount} · Vouchers: {vouchers.length} (1:1{' '}
            {invariantOk ? 'verified' : 'mismatch'})
          </span>
          <span className="rounded-full border border-border bg-surface-muted px-2.5 py-1 font-mono text-text-muted">
            SAP Integrated: {integratedCount}
          </span>
        </div>

        <button
          type="button"
          onClick={() => resetAndClearMockData(dispatch)}
          className="inline-flex min-h-[38px] items-center justify-center gap-1.5 self-start rounded-md border border-border bg-surface px-3.5 py-2 text-sm font-medium text-text transition-colors hover:bg-surface-muted sm:self-center"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset Mock Data
        </button>
      </div>

      {validationError && (
        <div role="alert" className="flex items-start gap-2 rounded-md badge-danger px-3.5 py-2 text-sm">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{validationError}</p>
        </div>
      )}

      {actionNotice && (
        <p
          role="status"
          aria-live="polite"
          className="rounded-md border border-border bg-surface-muted px-3.5 py-2 text-sm text-text"
        >
          {actionNotice}
        </p>
      )}
    </div>
  );
}
