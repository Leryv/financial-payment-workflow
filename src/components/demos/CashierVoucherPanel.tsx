import { Paperclip, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  attachPaymentEvidence,
  markVoucherPaid,
  selectVoucher,
  setCashierFilter,
  syncVoucherToSap,
  type CashierFilter,
} from '../../store/workflowSlice';

const FILTER_OPTIONS: Array<{ value: CashierFilter; label: string }> = [
  { value: 'ALL', label: 'All' },
  { value: 'unpaid', label: 'Unpaid' },
  { value: 'paid', label: 'Paid' },
];

function currentTimestampLabel(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

export function CashierVoucherPanel() {
  const dispatch = useAppDispatch();
  const vouchers = useAppSelector((s) => s.workflow.vouchers);
  const filter = useAppSelector((s) => s.workflow.cashierFilter);
  const selectedVoucherId = useAppSelector((s) => s.workflow.selectedVoucherId);

  const [evidenceInput, setEvidenceInput] = useState('receipt-001.pdf');

  const visibleVouchers = vouchers.filter((voucher) =>
    filter === 'ALL' ? true : voucher.paymentState === filter,
  );

  const selectedVoucher =
    vouchers.find((v) => v.id === selectedVoucherId) ?? visibleVouchers[0] ?? null;

  function handleAttach(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedVoucher) {
      return;
    }
    dispatch(
      attachPaymentEvidence({
        voucherId: selectedVoucher.id,
        fileName: evidenceInput,
        actor: 'cashier.manager',
        timestamp: currentTimestampLabel(),
      }),
    );
  }

  return (
    <section
      aria-labelledby="cashier-panel-heading"
      className="rounded-lg border border-border bg-surface p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-3">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-accent">
            Step 2 &amp; 3 — Cashier Manager &amp; SAP Sync
          </p>
          <h3 id="cashier-panel-heading" className="mt-0.5 text-base font-semibold text-text">
            Payment List &amp; Voucher Desk
          </h3>
        </div>

        <div className="flex gap-1.5">
          {FILTER_OPTIONS.map((opt) => {
            const active = opt.value === filter;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => dispatch(setCashierFilter(opt.value))}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                  active
                    ? 'border-accent bg-accent text-accent-contrast'
                    : 'border-border bg-surface-muted text-text'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {vouchers.length === 0 ? (
        <p className="mt-4 rounded-md border border-dashed border-border bg-surface-muted px-4 py-8 text-center text-sm text-text-muted">
          No vouchers yet. Approve an LPT document in Step 1 to generate a 1:1 voucher assigned to Cashier Manager.
        </p>
      ) : (
        <div className="mt-4 space-y-4">
          <ul className="space-y-2.5">
            {visibleVouchers.map((voucher) => {
              const isSelected = selectedVoucher?.id === voucher.id;
              return (
                <li
                  key={voucher.id}
                  className={`rounded-md border p-3 text-xs ${
                    isSelected
                      ? 'border-accent bg-surface-muted/80'
                      : 'border-border bg-surface'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-mono font-semibold text-text">
                        {voucher.voucherCode}{' '}
                        <span className="font-normal text-text-muted">
                          (from {voucher.lptCode})
                        </span>
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-text">{voucher.title}</p>
                      <p className="mt-0.5 text-text-muted">
                        Assigned to: <span className="text-text">{voucher.assignedTo}</span> · Evidence:{' '}
                        <span className="font-mono text-text">
                          {voucher.evidenceFiles.length === 0
                            ? 'None'
                            : voucher.evidenceFiles.join(', ')}
                        </span>
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <span
                        className={`rounded-full px-2 py-0.5 font-semibold ${
                          voucher.paymentState === 'paid' ? 'badge-success' : 'badge-warning'
                        }`}
                      >
                        {voucher.paymentState === 'paid' ? 'Paid' : 'Unpaid'}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-semibold ${
                          voucher.sapState === 'integrated' ? 'badge-info' : 'badge-neutral'
                        }`}
                      >
                        {voucher.sapState === 'integrated'
                          ? 'Integrated with SAP'
                          : 'SAP Pending'}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => dispatch(selectVoucher(voucher.id))}
                      aria-pressed={isSelected}
                      className={`rounded-md border px-2.5 py-1 text-[11px] font-medium ${
                        isSelected
                          ? 'border-accent bg-accent text-accent-contrast'
                          : 'border-border bg-surface-muted text-text hover:border-accent'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Manage Voucher'}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          {selectedVoucher && (
            <div className="space-y-3 rounded-md border border-border bg-surface-muted p-4">
              <p className="text-xs font-semibold text-text">
                Active Voucher: <span className="font-mono">{selectedVoucher.voucherCode}</span>
              </p>

              <form onSubmit={handleAttach} noValidate className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor="evidence-file" className="sr-only">
                  Mock payment evidence filename
                </label>
                <input
                  id="evidence-file"
                  type="text"
                  value={evidenceInput}
                  onChange={(e) => setEvidenceInput(e.target.value)}
                  placeholder="e.g., receipt-001.pdf"
                  className="flex-1 rounded-md border border-border bg-bg px-3 py-1.5 font-mono text-xs text-text"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-text hover:border-accent"
                >
                  <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
                  Attach Evidence
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  disabled={selectedVoucher.paymentState === 'paid'}
                  onClick={() =>
                    dispatch(
                      markVoucherPaid({
                        voucherId: selectedVoucher.id,
                        confirmedBy: 'cashier.manager',
                        timestamp: currentTimestampLabel(),
                      }),
                    )
                  }
                  className="rounded-md bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-contrast hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {selectedVoucher.paymentState === 'paid' ? 'Marked Paid' : 'Mark as Paid'}
                </button>

                <button
                  type="button"
                  disabled={selectedVoucher.sapState === 'integrated'}
                  onClick={() =>
                    dispatch(
                      syncVoucherToSap({
                        voucherId: selectedVoucher.id,
                        triggeredBy: 'integration.service',
                        timestamp: currentTimestampLabel(),
                      }),
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-md border border-accent/60 bg-surface px-3.5 py-1.5 text-xs font-semibold text-accent hover:bg-accent hover:text-accent-contrast disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  {selectedVoucher.sapState === 'integrated'
                    ? 'Integrated with SAP'
                    : 'Sync to SAP'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
