export type Locale = 'en' | 'id';
export type ThemeMode = 'light' | 'dark';

export type ProjectStatus =
  | 'production'
  | 'independent'
  | 'prototype'
  | 'in-progress'
  | 'archived';

export type Contribution = 'individual' | 'team' | 'contributor';

export type Disclosure =
  | 'public'
  | 'sanitized-only'
  | 'needs-approval'
  | 'do-not-publish';

export type LinkKind = 'web' | 'email' | 'whatsapp' | 'internal';

export interface ContactChannel {
  id: 'email' | 'whatsapp' | 'linkedin' | 'instagram' | 'github';
  kind: LinkKind;
  label: string;
  value: string;
  href: string;
  external: boolean;
  valueVerified: boolean;
  publicationConsent: boolean;
}

export interface Profile {
  name: string;
  targetRole: string;
  positioningMain: string;
  positioningSupporting: string;
  education: string;
  experienceNote: string;
  showGithub: boolean;
  channels: ContactChannel[];
}

export interface TechStackUsage {
  name: string;
  role: string;
}

export interface DecisionRecordItem {
  id: string;
  decision: string;
  context: string;
  alternatives: string[];
  why: string;
  tradeOff: string;
}

export interface DiagramMeta {
  id: string;
  title: string;
  caption: string;
  steps: string[];
}

export interface ImplementationHighlight {
  title: string;
  summary: string;
  codeLabel?: string;
  codeSnippet?: string;
}

export interface CaseStudyP02Data {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  status: ProjectStatus;
  statusConfirmed: boolean;
  contribution: Contribution;
  contributionConfirmed: boolean;
  disclosure: Disclosure;
  confidential: boolean;
  categories: string[];
  caseStudyStack: TechStackUsage[];
  simulationStack: string[];
  availabilityNote: string;
  simulationDisclaimer: string;
  omittedBranchesNote: string;
  confidentialityNote: string;
  overview: string[];
  businessContext: string;
  problemSummary: string;
  knownWorkflow: string[];
  challenges: string[];
  solutionApproach: string[];
  decisions: DecisionRecordItem[];
  highlights: ImplementationHighlight[];
  limitations: string[];
  whatILearned: string[];
  diagrams: Record<'swimlane' | 'entityState', DiagramMeta>;
  toc: Array<{ id: string; label: string }>;
}

export type LptApprovalState = 'in_approval' | 'approved';
export type VoucherPaymentState = 'unpaid' | 'paid';
export type SapSyncState = 'not_integrated' | 'integrated';

export interface LptDocument {
  id: string;
  documentCode: string;
  title: string;
  departmentLabel: string;
  payeeLabel: string;
  categoryLabel: string;
  amount: number;
  dueDate: string;
  referenceNote: string;
  submittedAt: string;
  approvalState: LptApprovalState;
  approvedAt: string | null;
  approvedBy: string | null;
  voucherId: string | null;
}

export interface PaymentVoucher {
  id: string;
  voucherCode: string;
  lptId: string;
  lptCode: string;
  title: string;
  payeeLabel: string;
  categoryLabel: string;
  amount: number;
  assignedTo: 'Cashier Manager';
  paymentState: VoucherPaymentState;
  evidenceFiles: string[];
  paidAt: string | null;
  paidConfirmedBy: string | null;
  sapState: SapSyncState;
  sapDocumentId: string | null;
  sapSyncedAt: string | null;
}

export type WorkflowEventType =
  | 'LPT_CREATED'
  | 'LPT_APPROVED'
  | 'EVIDENCE_ATTACHED'
  | 'MARKED_PAID'
  | 'SAP_INTEGRATED';

export interface WorkflowEvent {
  id: string;
  step: WorkflowEventType;
  entityCode: string;
  actor: string;
  detail: string;
  timestamp: string;
}

export interface SapSyncResultItem {
  voucherId: string;
  voucherCode: string;
  lptCode: string;
  sapDocumentId: string;
  syncedAt: string;
  amount: number;
}
