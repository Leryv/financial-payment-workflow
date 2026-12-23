import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
  LptDocument,
  PaymentVoucher,
  SapSyncResultItem,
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
  lastSapSyncResults: SapSyncResultItem[];
  nextLptSeq: number;
  nextVoucherSeq: number;
  nextEventSeq: number;
  nextSapSeq: number;
}

const INITIAL_LPTS: LptDocument[] = [
  {
    id: 'LPT-01',
    documentCode: 'LPT-MOCK-001',
    title: 'Facility Maintenance Settlement (mock)',
    departmentLabel: 'Operations Unit A',
    payeeLabel: 'Illustrative Vendor A (mock)',
    categoryLabel: 'Facility Maintenance',
    amount: 14500000,
    dueDate: '2026-12-28',
    referenceNote: 'Monthly preventive service — mock entry',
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
    payeeLabel: 'Illustrative Vendor B (mock)',
    categoryLabel: 'IT Support',
    amount: 8750000,
    dueDate: '2026-12-29',
    referenceNote: 'Workstation peripheral upkeep — mock entry',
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
    payeeLabel: 'Illustrative Vendor C (mock)',
    categoryLabel: 'Fleet Operations',
    amount: 6200000,
    dueDate: '2026-12-30',
    referenceNote: 'Scheduled inspection settlement — mock entry',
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
    payeeLabel: 'Illustrative Vendor D (mock)',
    categoryLabel: 'General Affairs',
    amount: 3900000,
    dueDate: '2026-12-31',
    referenceNote: 'Quarterly stationery restock — mock entry',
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
    lastSapSyncResults: [],
    nextLptSeq: 5,
    nextVoucherSeq: 1,
    nextEventSeq: 1,
    nextSapSeq: 1,
  };
}

function nextEventId(seq: number): string {
  return `EVT-${String(seq).padStart(4, '0')}`;
}

function nextLptCode(seq: number): string {
  return `LPT-MOCK-${String(seq).padStart(3, '0')}`;
}

function nextVoucherCode(seq: number): string {
  return `VCH-MOCK-${String(seq).padStart(3, '0')}`;
}

function nextSapDocId(seq: number): string {
  return `SAP-MOCK-2026-${String(seq).padStart(4, '0')}`;
}

const ALLOWED_EVIDENCE_EXT = /\.(?:pdf|png|jpe?g)$/i;

export interface CreateLptPayload {
  title: string;
  departmentLabel?: string;
  payeeLabel: string;
  categoryLabel: string;
  amount: number;
  dueDate: string;
  referenceNote?: string;
  timestamp: string;
}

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
    clearActionNotice(state) {
      state.actionNotice = null;
    },
    clearLastSapSyncResults(state) {
      state.lastSapSyncResults = [];
    },
    createLpt(state, action: PayloadAction<CreateLptPayload>) {
      const title = action.payload.title.trim();
      const payeeLabel = action.payload.payeeLabel.trim();
      const categoryLabel = action.payload.categoryLabel.trim();
      const departmentLabel = action.payload.departmentLabel?.trim() || 'Finance Operations';
      const referenceNote = action.payload.referenceNote?.trim() || 'Mock submission note';
      const dueDate = action.payload.dueDate.trim() || '2026-12-31';
      const amount = Number(action.payload.amount);

      if (!title || !payeeLabel || !categoryLabel || !Number.isFinite(amount) || amount <= 0) {
        state.validationError =
          'Complete title, illustrative payee, category, and a positive mock amount.';
        state.actionNotice = null;
        return;
      }

      const seq = state.nextLptSeq;
      state.nextLptSeq += 1;
      const id = `LPT-${String(seq).padStart(2, '0')}`;
      const documentCode = nextLptCode(seq);

      const newLpt: LptDocument = {
        id,
        documentCode,
        title,
        departmentLabel,
        payeeLabel,
        categoryLabel,
        amount: Math.round(amount),
        dueDate,
        referenceNote,
        submittedAt: action.payload.timestamp,
        approvalState: 'in_approval',
        approvedAt: null,
        approvedBy: null,
        voucherId: null,
      };

      state.lpts.unshift(newLpt);
      state.events.unshift({
        id: nextEventId(state.nextEventSeq),
        step: 'LPT_CREATED',
        entityCode: documentCode,
        actor: 'requester.demo',
        detail: `Created mock LPT (${categoryLabel}) for ${payeeLabel}.`,
        timestamp: action.payload.timestamp,
      });
      state.nextEventSeq += 1;
      state.validationError = null;
      state.actionNotice = `Created ${documentCode} in approval queue.`;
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
        payeeLabel: lpt.payeeLabel,
        categoryLabel: lpt.categoryLabel,
        amount: lpt.amount,
        assignedTo: 'Cashier Manager',
        paymentState: 'unpaid',
        evidenceFiles: [],
        paidAt: null,
        paidConfirmedBy: null,
        sapState: 'not_integrated',
        sapDocumentId: null,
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
        detail:
          'Approved LPT and generated exactly 1 linked Voucher assigned to Cashier Manager (unpaid).',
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
        detail: `Marked voucher Paid with ${voucher.evidenceFiles.length} evidence file(s). Ready for SAP Posting.`,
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

      const sapDocumentId = nextSapDocId(state.nextSapSeq);
      state.nextSapSeq += 1;

      voucher.sapState = 'integrated';
      voucher.sapDocumentId = sapDocumentId;
      voucher.sapSyncedAt = timestamp;

      state.lastSapSyncResults = [
        {
          voucherId: voucher.id,
          voucherCode: voucher.voucherCode,
          lptCode: voucher.lptCode,
          sapDocumentId,
          syncedAt: timestamp,
          amount: voucher.amount,
        },
      ];

      state.events.unshift({
        id: nextEventId(state.nextEventSeq),
        step: 'SAP_INTEGRATED',
        entityCode: `${voucher.voucherCode} → ${sapDocumentId}`,
        actor,
        detail: 'Simulated client-side transition to Integrated with SAP (no live API call).',
        timestamp,
      });
      state.nextEventSeq += 1;
      state.validationError = null;
      state.actionNotice = `${voucher.voucherCode} is now Integrated with SAP (${sapDocumentId}, simulated).`;
    },
    batchSyncVouchersToSap(
      state,
      action: PayloadAction<{ voucherIds: string[]; triggeredBy?: string; timestamp: string }>,
    ) {
      const { voucherIds, timestamp } = action.payload;
      const actor = action.payload.triggeredBy?.trim() || 'integration.service';
      const synced: SapSyncResultItem[] = [];

      for (const voucherId of voucherIds) {
        const voucher = state.vouchers.find((v) => v.id === voucherId);
        if (!voucher || voucher.paymentState !== 'paid' || voucher.sapState === 'integrated') {
          continue;
        }
        const sapDocumentId = nextSapDocId(state.nextSapSeq);
        state.nextSapSeq += 1;

        voucher.sapState = 'integrated';
        voucher.sapDocumentId = sapDocumentId;
        voucher.sapSyncedAt = timestamp;

        synced.push({
          voucherId: voucher.id,
          voucherCode: voucher.voucherCode,
          lptCode: voucher.lptCode,
          sapDocumentId,
          syncedAt: timestamp,
          amount: voucher.amount,
        });

        state.events.unshift({
          id: nextEventId(state.nextEventSeq),
          step: 'SAP_INTEGRATED',
          entityCode: `${voucher.voucherCode} → ${sapDocumentId}`,
          actor,
          detail: 'Simulated batch transition to Integrated with SAP (no live API call).',
          timestamp,
        });
        state.nextEventSeq += 1;
      }

      if (synced.length === 0) {
        state.validationError = 'Select at least one Paid voucher ready for SAP posting.';
        state.actionNotice = null;
        return;
      }

      state.lastSapSyncResults = synced;
      state.validationError = null;
      state.actionNotice = `Synced ${synced.length} voucher(s) to Mock SAP.`;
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
  clearActionNotice,
  clearLastSapSyncResults,
  createLpt,
  approveLpt,
  attachPaymentEvidence,
  markVoucherPaid,
  syncVoucherToSap,
  batchSyncVouchersToSap,
  resetMockData,
} = workflowSlice.actions;

export const workflowReducer = workflowSlice.reducer;
