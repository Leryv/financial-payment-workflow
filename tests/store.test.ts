import { describe, expect, it } from 'vitest';
import { createAppStore } from '../src/store';
import { setLocale, setTheme, toggleTheme } from '../src/store/uiSlice';
import {
  approveLpt,
  attachPaymentEvidence,
  batchSyncVouchersToSap,
  createLpt,
  markVoucherPaid,
  resetMockData,
  syncVoucherToSap,
} from '../src/store/workflowSlice';

describe('workflowSlice & uiSlice', () => {
  it('seeds 4 in_approval LPTs and 0 vouchers initially', () => {
    const store = createAppStore();
    const state = store.getState().workflow;
    expect(state.lpts).toHaveLength(4);
    expect(state.lpts.every((doc) => doc.approvalState === 'in_approval')).toBe(true);
    expect(state.vouchers).toHaveLength(0);
  });

  it('creates a new mock LPT document cleanly', () => {
    const store = createAppStore();
    store.dispatch(
      createLpt({
        title: 'Warehouse Safety Check (mock)',
        payeeLabel: 'Illustrative Vendor E (mock)',
        categoryLabel: 'Facility Maintenance',
        amount: 4200000,
        dueDate: '2026-12-30',
        referenceNote: 'Mock note',
        timestamp: '2026-12-23 09:00',
      }),
    );

    const state = store.getState().workflow;
    expect(state.lpts).toHaveLength(5);
    expect(state.lpts[0]?.documentCode).toBe('LPT-MOCK-005');
    expect(state.lpts[0]?.approvalState).toBe('in_approval');
    expect(state.events[0]?.step).toBe('LPT_CREATED');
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
    expect(voucher?.sapDocumentId).toBe('SAP-MOCK-2026-0001');
  });

  it('supports batch syncing multiple Paid vouchers to Mock SAP', () => {
    const store = createAppStore();
    store.dispatch(approveLpt({ lptId: 'LPT-01', timestamp: '2026-12-23 09:10' }));
    store.dispatch(approveLpt({ lptId: 'LPT-02', timestamp: '2026-12-23 09:11' }));

    const ids = store.getState().workflow.vouchers.map((v) => v.id);
    for (const id of ids) {
      store.dispatch(
        attachPaymentEvidence({
          voucherId: id,
          fileName: `receipt-${id}.pdf`,
          timestamp: '2026-12-23 09:12',
        }),
      );
      store.dispatch(markVoucherPaid({ voucherId: id, timestamp: '2026-12-23 09:13' }));
    }

    store.dispatch(
      batchSyncVouchersToSap({
        voucherIds: ids,
        timestamp: '2026-12-23 09:15',
      }),
    );

    const state = store.getState().workflow;
    expect(state.vouchers.every((v) => v.sapState === 'integrated')).toBe(true);
    expect(state.lastSapSyncResults).toHaveLength(2);
    expect(state.lastSapSyncResults.map((r) => r.sapDocumentId)).toEqual([
      'SAP-MOCK-2026-0001',
      'SAP-MOCK-2026-0002',
    ]);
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

  it('toggles locale and theme state in uiSlice', () => {
    const store = createAppStore();
    expect(store.getState().ui.locale).toBe('en');
    expect(store.getState().ui.theme).toBe('light');

    store.dispatch(setLocale('id'));
    expect(store.getState().ui.locale).toBe('id');

    store.dispatch(toggleTheme());
    expect(store.getState().ui.theme).toBe('dark');

    store.dispatch(setTheme('light'));
    expect(store.getState().ui.theme).toBe('light');
  });
});
