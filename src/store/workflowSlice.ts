import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
  LptDocument,
  PaymentVoucher,
  VoucherPaymentState,
  WorkflowEvent,
} from '../types/domain';

export type CashierFilter = 'ALL' | VoucherPaymentState;

export interface WorkflowState {
  lpts: LptDocument[];
  vouchers: PaymentVoucher[];
  events: WorkflowEvent[];
  cashierFilter: CashierFilter;
  selectedVoucherId: string | null;
  validationError: string | null;
  actionNotice: string | null;
  nextVoucherSeq: number;
  nextEventSeq: number;
}

const INITIAL_LPTS: LptDocument[] = [
  {
    id: 'LPT-01',
    documentCode: 'LPT-MOCK-001',
    title: 'Facility Maintenance Settlement (mock)',
    departmentLabel: 'Operations Unit A',
    submittedAt: '2026-12-20 09:00',
    approvalState: 'in_approval',
    approvedAt: null,
    approvedBy: null,
    voucherId: null,
  },
  {
    id: 'LPT-02',
    documentCode: 'LPT-MOCK-002',
    title: 'IT Equipment Support Request (mock)',
    departmentLabel: 'IT Support',
    submittedAt: '2026-12-20 11:30',
    approvalState: 'in_approval',
    approvedAt: null,
    approvedBy: null,
    voucherId: null,
  },
  {
    id: 'LPT-03',
    documentCode: 'LPT-MOCK-003',
    title: 'Fleet Service Reimbursement (mock)',
    departmentLabel: 'Logistics Unit B',
    submittedAt: '2026-12-21 08:45',
    approvalState: 'in_approval',
    approvedAt: null,
    approvedBy: null,
    voucherId: null,
  },
  {
    id: 'LPT-04',
    documentCode: 'LPT-MOCK-004',
    title: 'Office Supplies Payment Request (mock)',
    departmentLabel: 'General Affairs',
    submittedAt: '2026-12-22 10:15',
    approvalState: 'in_approval',
    approvedAt: null,
    approvedBy: null,
    voucherId: null,
  },
];

export function createInitialWorkflowState(): WorkflowState {
  return {
    lpts: INITIAL_LPTS.map((doc) => ({ ...doc })),
    vouchers: [],
    events: [],
    cashierFilter: 'ALL',
    selectedVoucherId: null,
    validationError: null,
    actionNotice: null,
    nextVoucherSeq: 1,
    nextEventSeq: 1,
  };
}

function nextEventId(seq: number): string {
  return `EVT-${String(seq).padStart(4, '0')}`;
}

function nextVoucherCode(seq: number): string {
  return `VCH-MOCK-${String(seq).padStart(3, '0')}`;
}

const ALLOWED_EVIDENCE_EXT = /\.(?:pdf|png|jpe?g)$/i;

const workflowSlice = createSlice({
  name: 'workflow',
  initialState: createInitialWorkflowState,
  reducers: {
    selectVoucher(state, action: PayloadAction<string | null>) {
      state.selectedVoucherId = action.payload;
      state.validationError = null;
    },
    setCashierFilter(state, action: PayloadAction<CashierFilter>) {
      state.cashierFilter = action.payload;
    },
    clearValidationError(state) {
      state.validationError = null;
    },
    approveLpt(
      state,
      action: PayloadAction<{ lptId: string; approvedBy?: string; timestamp: string }>,
    ) {
      const { lptId, timestamp } = action.payload;
      const actor = action.payload.approvedBy?.trim() || 'approver.demo';
      const lpt = state.lpts.find((doc) => doc.id === lptId);

      if (!lpt) {
        state.validationError = `LPT document ${lptId} was not found.`;
        state.actionNotice = null;
        return;
      }

      const existingLinkedVoucher = state.vouchers.find((v) => v.lptId === lpt.id);
      if (
        lpt.approvalState === 'approved' ||
        lpt.voucherId !== null ||
        existingLinkedVoucher !== undefined
      ) {
        state.validationError =
          '1:1 rule enforced: this LPT already generated its single linked voucher.';
        state.actionNotice = null;
        return;
      }

      const seq = state.nextVoucherSeq;
      state.nextVoucherSeq += 1;
      const voucherId = `VCH-${String(seq).padStart(2, '0')}`;
      const voucherCode = nextVoucherCode(seq);

      const voucher: PaymentVoucher = {
        id: voucherId,
        voucherCode,
        lptId: lpt.id,
        lptCode: lpt.documentCode,
        title: lpt.title,
        assignedTo: 'Cashier Manager',
        paymentState: 'unpaid',
        evidenceFiles: [],
        paidAt: null,
        paidConfirmedBy: null,
        sapState: 'not_integrated',
        sapSyncedAt: null,
      };

      lpt.approvalState = 'approved';
      lpt.approvedAt = timestamp;
      lpt.approvedBy = actor;
      lpt.voucherId = voucherId;

      state.vouchers.unshift(voucher);
      state.selectedVoucherId = voucherId;
      state.events.unshift({
        id: nextEventId(state.nextEventSeq),
        step: 'LPT_APPROVED',
        entityCode: `${lpt.documentCode} → ${voucherCode}`,
        actor,
        detail: 'Approved LPT and generated exactly 1 linked Voucher assigned to Cashier Manager (unpaid).',
        timestamp,
      });
      state.nextEventSeq += 1;
      state.validationError = null;
      state.actionNotice = `Approved ${lpt.documentCode} and generated 1 linked voucher (${voucherCode}).`;
    },
    attachPaymentEvidence(
      state,
      action: PayloadAction<{
        voucherId: string;
        fileName: string;
        actor?: string;
        timestamp: string;
      }>,
    ) {
      const { voucherId, timestamp } = action.payload;
      const actor = action.payload.actor?.trim() || 'cashier.manager';
      const cleanedName = action.payload.fileName.trim();

      if (!cleanedName) {
        state.validationError = 'Enter a mock evidence filename (e.g., receipt-001.pdf).';
        state.actionNotice = null;
        return;
      }
      if (!ALLOWED_EVIDENCE_EXT.test(cleanedName)) {
        state.validationError = 'Use a mock receipt filename ending in .pdf, .png, or .jpg.';
        state.actionNotice = null;
        return;
      }

      const voucher = state.vouchers.find((v) => v.id === voucherId);
      if (!voucher) {
        state.validationError = `Voucher ${voucherId} was not found.`;
        state.actionNotice = null;
        return;
      }

      if (voucher.evidenceFiles.includes(cleanedName)) {
        state.validationError = `Evidence "${cleanedName}" is already attached to ${voucher.voucherCode}.`;
        state.actionNotice = null;
        return;
      }

      voucher.evidenceFiles.push(cleanedName);
      state.events.unshift({
        id: nextEventId(state.nextEventSeq),
        step: 'EVIDENCE_ATTACHED',
        entityCode: voucher.voucherCode,
        actor,
        detail: `Attached mock payment evidence filename: ${cleanedName}.`,
        timestamp,
      });
      state.nextEventSeq += 1;
      state.validationError = null;
      state.actionNotice = `Attached ${cleanedName} to ${voucher.voucherCode}.`;
    },
    markVoucherPaid(
      state,
      action: PayloadAction<{ voucherId: string; confirmedBy?: string; timestamp: string }>,
    ) {
      const { voucherId, timestamp } = action.payload;
      const actor = action.payload.confirmedBy?.trim() || 'cashier.manager';
      const voucher = state.vouchers.find((v) => v.id === voucherId);

      if (!voucher) {
        state.validationError = `Voucher ${voucherId} was not found.`;
        state.actionNotice = null;
        return;
      }
      if (voucher.paymentState === 'paid') {
        state.actionNotice = `${voucher.voucherCode} is already marked Paid.`;
        state.validationError = null;
        return;
      }
      if (voucher.evidenceFiles.length === 0) {
        state.validationError =
          'Attach at least one mock payment evidence filename (e.g., receipt-001.pdf) before marking Paid.';
        state.actionNotice = null;
        return;
      }

      voucher.paymentState = 'paid';
      voucher.paidAt = timestamp;
      voucher.paidConfirmedBy = actor;
      state.events.unshift({
        id: nextEventId(state.nextEventSeq),
        step: 'MARKED_PAID',
        entityCode: voucher.voucherCode,
        actor,
        detail: `Marked voucher Paid with ${voucher.evidenceFiles.length} evidence file(s).`,
        timestamp,
      });
      state.nextEventSeq += 1;
      state.validationError = null;
      state.actionNotice = `${voucher.voucherCode} marked Paid and ready to sync to SAP.`;
    },
    syncVoucherToSap(
      state,
      action: PayloadAction<{ voucherId: string; triggeredBy?: string; timestamp: string }>,
    ) {
      const { voucherId, timestamp } = action.payload;
      const actor = action.payload.triggeredBy?.trim() || 'integration.service';
      const voucher = state.vouchers.find((v) => v.id === voucherId);

      if (!voucher) {
        state.validationError = `Voucher ${voucherId} was not found.`;
        state.actionNotice = null;
        return;
      }
      if (voucher.paymentState !== 'paid') {
        state.validationError = 'Voucher must be marked Paid before syncing to SAP.';
        state.actionNotice = null;
        return;
      }
      if (voucher.sapState === 'integrated') {
        state.actionNotice = `${voucher.voucherCode} is already Integrated with SAP.`;
        state.validationError = null;
        return;
      }

      voucher.sapState = 'integrated';
      voucher.sapSyncedAt = timestamp;
      state.events.unshift({
        id: nextEventId(state.nextEventSeq),
        step: 'SAP_INTEGRATED',
        entityCode: voucher.voucherCode,
        actor,
        detail: 'Simulated client-side transition to Integrated with SAP (no live API call).',
        timestamp,
      });
      state.nextEventSeq += 1;
      state.validationError = null;
      state.actionNotice = `${voucher.voucherCode} is now Integrated with SAP (simulated).`;
    },
    resetMockData() {
      return createInitialWorkflowState();
    },
  },
});

export const {
  selectVoucher,
  setCashierFilter,
  clearValidationError,
  approveLpt,
  attachPaymentEvidence,
  markVoucherPaid,
  syncVoucherToSap,
  resetMockData,
} = workflowSlice.actions;

export const workflowReducer = workflowSlice.reducer;
