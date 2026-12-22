import { FileCheck2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store';
import { approveLpt } from '../../store/workflowSlice';

function currentTimestampLabel(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

export function LptApprovalPanel() {
  const dispatch = useAppDispatch();
  const lpts = useAppSelector((s) => s.workflow.lpts);
  const vouchers = useAppSelector((s) => s.workflow.vouchers);

  return (
    <section
      aria-labelledby="lpt-panel-heading"
      className="rounded-lg border border-border bg-surface p-5"
    >
      <div className="border-b border-border pb-3">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-accent">
          Step 1 — Approval Stage
        </p>
        <h3 id="lpt-panel-heading" className="mt-0.5 text-base font-semibold text-text">
          LPT Documents (Lembar Pengantar Transaksi)
        </h3>
        <p className="mt-0.5 text-xs text-text-muted">
          Approving an LPT generates strictly one linked Voucher (1:1 rule enforced inside Redux).
        </p>
      </div>

      <ul className="mt-4 space-y-3">
        {lpts.map((doc) => {
          const linkedVoucher = doc.voucherId
            ? vouchers.find((v) => v.id === doc.voucherId)
            : null;
          const approved = doc.approvalState === 'approved';

          return (
            <li
              key={doc.id}
              className={`rounded-md border p-3.5 text-xs ${
                approved ? 'border-border bg-surface-muted/70' : 'border-border bg-surface'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-mono font-semibold text-text">{doc.documentCode}</p>
                  <p className="mt-0.5 text-sm font-medium text-text">{doc.title}</p>
                  <p className="mt-0.5 text-text-muted">
                    {doc.departmentLabel} · Submitted{' '}
                    <span className="font-mono">{doc.submittedAt}</span>
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-semibold ${
                    approved ? 'badge-success' : 'badge-warning'
                  }`}
                >
                  {approved ? 'Approved' : 'In Approval'}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                {linkedVoucher ? (
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
                    <FileCheck2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    Linked 1:1 → <span className="font-semibold text-text">{linkedVoucher.voucherCode}</span>
                  </p>
                ) : (
                  <span className="text-[11px] text-text-muted">No voucher generated yet</span>
                )}

                <button
                  type="button"
                  disabled={approved}
                  onClick={() =>
                    dispatch(
                      approveLpt({
                        lptId: doc.id,
                        approvedBy: 'approver.demo',
                        timestamp: currentTimestampLabel(),
                      }),
                    )
                  }
                  aria-label={
                    approved
                      ? `${doc.documentCode} already approved`
                      : `Approve LPT ${doc.documentCode}`
                  }
                  className="rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-accent-contrast transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {approved && linkedVoucher
                    ? `Approved → ${linkedVoucher.voucherCode}`
                    : 'Approve LPT'}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
