import { describe, expect, it } from 'vitest';
import { createAppStore } from '../src/store';
import {
  approveLpt,
  attachPaymentEvidence,
  markVoucherPaid,
  resetMockData,
  syncVoucherToSap,
} from '../src/store/workflowSlice';

describe('workflowSlice', () => {
  it('seeds 4 in_approval LPTs and 0 vouchers initially', () => {
    const store = createAppStore();
    const state = store.getState().workflow;
    expect(state.lpts).toHaveLength(4);
    expect(state.lpts.every((doc) => doc.approvalState === 'in_approval')).toBe(true);
    expect(state.vouchers).toHaveLength(0);
  });

  it('enforces strict 1:1 LPT-to-Voucher rule and prevents duplicates', () => {
    const store = createAppStore();

    store.dispatch(
      approveLpt({ lptId: 'LPT-01', approvedBy: 'approver.one', timestamp: '2026-12-23 09:00' }),
    );
    expect(store.getState().workflow.vouchers).toHaveLength(1);
    expect(store.getState().workflow.vouchers[0]?.lptId).toBe('LPT-01');
    expect(store.getState().workflow.vouchers[0]?.paymentState).toBe('unpaid');

    // Attempt second approval on the same LPT -> must NOT create a duplicate voucher.
    store.dispatch(
      approveLpt({ lptId: 'LPT-01', approvedBy: 'approver.two', timestamp: '2026-12-23 09:05' }),
    );
    expect(store.getState().workflow.vouchers).toHaveLength(1);
    expect(store.getState().workflow.validationError).toContain('1:1 rule');
  });

  it('requires evidence before Paid and Paid status before SAP sync', () => {
    const store = createAppStore();
    store.dispatch(approveLpt({ lptId: 'LPT-02', timestamp: '2026-12-23 09:10' }));
    const voucherId = store.getState().workflow.vouchers[0]?.id;
    expect(voucherId).toBeDefined();
    if (!voucherId) return;

    // Cannot mark Paid without evidence.
    store.dispatch(markVoucherPaid({ voucherId, timestamp: '2026-12-23 09:12' }));
    expect(store.getState().workflow.validationError).toContain('evidence');
    expect(store.getState().workflow.vouchers[0]?.paymentState).toBe('unpaid');

    // Cannot sync to SAP while unpaid.
    store.dispatch(syncVoucherToSap({ voucherId, timestamp: '2026-12-23 09:13' }));
    expect(store.getState().workflow.validationError).toContain('Paid');
    expect(store.getState().workflow.vouchers[0]?.sapState).toBe('not_integrated');

    // Attach mock evidence, mark Paid, and sync to SAP.
    store.dispatch(
      attachPaymentEvidence({
        voucherId,
        fileName: 'receipt-001.pdf',
        timestamp: '2026-12-23 09:15',
      }),
    );
    store.dispatch(markVoucherPaid({ voucherId, timestamp: '2026-12-23 09:16' }));
    store.dispatch(syncVoucherToSap({ voucherId, timestamp: '2026-12-23 09:17' }));

    const voucher = store.getState().workflow.vouchers[0];
    expect(voucher?.evidenceFiles).toEqual(['receipt-001.pdf']);
    expect(voucher?.paymentState).toBe('paid');
    expect(voucher?.sapState).toBe('integrated');
  });

  it('resets mock data cleanly back to initial state', () => {
    const store = createAppStore();
    store.dispatch(approveLpt({ lptId: 'LPT-03', timestamp: '2026-12-23 09:20' }));
    expect(store.getState().workflow.vouchers).toHaveLength(1);

    store.dispatch(resetMockData());
    const state = store.getState().workflow;
    expect(state.vouchers).toHaveLength(0);
    expect(state.events).toHaveLength(0);
    expect(state.lpts.every((doc) => doc.approvalState === 'in_approval')).toBe(true);
  });
});
