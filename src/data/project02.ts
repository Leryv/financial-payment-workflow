import type { CaseStudyP02Data } from '../types/domain';

export const SIMULATION_DISCLAIMER =
  'Interactive client-side simulation using mock data (Redux state, no database). Not production data.';

export const OMITTED_BRANCHES_NOTE =
  'Failure and edge-case handling details are omitted for confidentiality.';

export const project02: CaseStudyP02Data = {
  slug: 'financial-payment-workflow',
  number: '02',
  title: 'Financial Document & Payment Workflow System',
  shortTitle: 'Case Study 02',
  summary:
    'Laravel and SQL Server workflow where approved LPT documents generate 1:1 vouchers, cashier managers track payments and evidence, and vouchers sync to SAP.',
  status: 'production',
  statusConfirmed: false,
  contribution: 'team',
  contributionConfirmed: false,
  disclosure: 'sanitized-only',
  confidential: true,
  categories: ['Enterprise Applications', 'Workflow Automation', 'System Integration'],
  caseStudyStack: [
    { name: 'Laravel', role: 'Workflow controllers, validation, and backend orchestration' },
    { name: 'Blade', role: 'Server-rendered approval and cashier manager views' },
    { name: 'Vite', role: 'Frontend asset bundling' },
    { name: 'Microsoft SQL Server', role: 'Transactional persistence for documents and vouchers' },
    { name: 'REST API (SAP integration)', role: 'Voucher integration after successful payment' },
  ],
  simulationStack: ['React', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'Vite'],
  availabilityNote:
    'Internal enterprise system — sanitized case study with client-side interactive simulation',
  simulationDisclaimer: SIMULATION_DISCLAIMER,
  omittedBranchesNote: OMITTED_BRANCHES_NOTE,
  confidentialityNote:
    'This is an internal enterprise system. Company names, document numbers, transaction amounts, endpoints, and internal configurations have been anonymized and generalized, and diagrams were redrawn for this portfolio. Failure and edge-case handling details are omitted for confidentiality.',
  overview: [
    'This internal system coordinates a structured approval-to-payment flow spanning document approval, voucher creation, cashier manager execution, payment evidence tracking, and ERP synchronization.',
    'Starting from an LPT (Lembar Pengantar Transaksi) document in approval, each approved LPT generates strictly one linked payment voucher (1:1 relationship) assigned to the Cashier Manager.',
    'Once payment evidence is attached and status is marked Paid, voucher data integrates with SAP. Below, you can step through this exact state progression inside a client-side Redux Toolkit simulation.',
  ],
  businessContext:
    'Finance teams need a controlled, auditable handoff from an approved payment request through cashier execution and ERP recording so downstream financial entries remain consistent.',
  problemSummary:
    'Multi-role financial handoffs risk duplicate voucher creation, missing payment evidence, and misaligned ERP records when approvals, payment tracking, and SAP synchronization are not tied to explicit state transitions.',
  knownWorkflow: [
    'An LPT (Lembar Pengantar Transaksi) document enters the approval process (in approval).',
    'Once approved, the system generates a payment voucher automatically.',
    'One LPT produces strictly one voucher (1:1 relationship enforced).',
    'The payment list is assigned to the Cashier Manager.',
    'The Cashier Manager tracks and manages unpaid / paid payment statuses.',
    'Payment evidence files can be uploaded and linked to the voucher.',
    'Once successful, voucher data is integrated with SAP.',
  ],
  challenges: [
    'Enforcing strict 1:1 integrity between an approved LPT document and its generated voucher.',
    'Separating role responsibilities across approval, cashier payment management, and ERP integration.',
    'Capturing payment evidence before completing payment status updates.',
    'Coordinating outbound REST API integration with SAP once payment succeeds.',
  ],
  solutionApproach: [
    'Modeled the core forward states explicitly across LPT approval, Voucher payment status, and SAP integration status.',
    'Implemented Laravel backend logic and Blade views bundled with Vite, backed by Microsoft SQL Server.',
    'Assigned approved vouchers directly into the Cashier Manager payment list with evidence attachment controls.',
    'Triggered SAP REST API integration after successful payment completion.',
  ],
  decisions: [
    {
      id: 'dec-one-to-one',
      decision: 'Enforce a strict 1:1 relationship between LPT documents and vouchers',
      context:
        'Approving an LPT generates a payment voucher assigned to the Cashier Manager queue.',
      alternatives: [
        'Allow manual voucher creation detached from LPT records',
        'Permit multiple partial vouchers per LPT by default',
      ],
      why: 'A strict 1:1 link keeps traceability direct and prevents accidental duplicate vouchers during approval.',
      tradeOff:
        'Does not model split-voucher payments out of the box without extending the entity model.',
    },
    {
      id: 'dec-evidence-before-paid',
      decision: 'Attach payment evidence prior to marking a voucher Paid',
      context:
        'Cashier managers track unpaid and paid statuses alongside supporting proof of payment.',
      alternatives: [
        'Allow marking vouchers Paid without attaching any evidence reference',
        'Store payment receipts outside the application workflow',
      ],
      why: 'Keeping evidence attached directly to the voucher preserves audit readiness before ERP sync.',
      tradeOff:
        'Adds an explicit attachment step in the cashier workflow before finalizing status.',
    },
    {
      id: 'dec-sap-after-paid',
      decision: 'Trigger SAP integration after successful payment confirmation',
      context:
        'Voucher data is integrated with SAP once the payment workflow step succeeds.',
      alternatives: [
        'Push draft LPT documents to SAP before payment confirmation',
        'Rely on manual re-keying of paid vouchers into SAP',
      ],
      why: 'Syncing completed vouchers reduces duplicate manual entry and keeps ERP entries aligned with paid status.',
      tradeOff:
        'External integration details and failure handling are intentionally omitted here for confidentiality.',
    },
  ],
  highlights: [
    {
      title: '1:1 Approval-to-Voucher Guard',
      summary:
        'Before generating a voucher, the state transition checks that the LPT has neither already been approved nor linked to an existing voucher record.',
      codeLabel: 'Illustrative, not production code',
      codeSnippet: `function approveLpt(state, lptId, actor, timestamp) {
  const lpt = state.lpts.find((item) => item.id === lptId);
  if (!lpt || lpt.approvalState === 'approved' || lpt.voucherId !== null) {
    return { error: '1:1 rule: this LPT already has a linked voucher.' };
  }

  const voucher = createVoucher({ lptId: lpt.id, assignedTo: 'Cashier Manager', paymentState: 'unpaid' });
  lpt.approvalState = 'approved';
  lpt.voucherId = voucher.id;
  state.vouchers.unshift(voucher);
  return { voucher };
}`,
    },
  ],
  limitations: [
    'Failure and edge-case handling details (such as rejection, revision, SAP retry, or payment reversal) are omitted for confidentiality.',
    'This interactive simulation models mock document titles and mock receipt filenames — no real financial amounts, SAP endpoints, or database tables are exposed.',
    'Specific role responsibilities performed personally versus by the wider team are pending final confirmation.',
  ],
  whatILearned: [
    'Designing clear state transitions and strict 1:1 entity integrity inside business workflows.',
    'Structuring approval, cashier management, and evidence attachment flows with Laravel, Blade, Vite, and SQL Server.',
    'Planning clean boundaries for integrating internal applications with enterprise ERP systems such as SAP.',
  ],
  diagrams: {
    swimlane: {
      id: 'diagram-p02-swimlane',
      title: 'Workflow Swimlane — LPT to SAP',
      caption:
        'Confirmed forward workflow across Requester/Approver, System, Cashier Manager, and SAP. Failure and edge-case handling details are omitted for confidentiality.',
      steps: [
        'Requester / Approver submits and approves the LPT (Lembar Pengantar Transaksi) document.',
        'System automatically generates exactly 1 linked Voucher (1:1 rule) and places it on the payment list.',
        'Cashier Manager reviews the unpaid voucher, attaches payment evidence, and marks it Paid.',
        'System triggers REST API integration to SAP once payment succeeds.',
        'SAP receives voucher data and the system records the integrated status.',
      ],
    },
    entityState: {
      id: 'diagram-p02-entity-state',
      title: 'Entity & State Flow',
      caption:
        'LPT (1) → Voucher (1) → Payment List (Unpaid → Paid) → Payment Evidence → Integrated with SAP. Failure and edge-case handling details are omitted for confidentiality.',
      steps: [
        'LPT document (cardinality 1) transitions from in approval to approved.',
        'Exactly 1 Voucher (cardinality 1) is created and linked 1:1 to that LPT.',
        'Voucher enters the Cashier Manager Payment List as unpaid.',
        'Payment evidence is attached and status transitions to paid.',
        'Completed voucher transitions to integrated with SAP.',
      ],
    },
  },
  toc: [
    { id: 'overview', label: 'Overview' },
    { id: 'interactive-demo', label: 'Interactive Redux Demo' },
    { id: 'workflow-context', label: 'Context & Known Flow' },
    { id: 'diagrams', label: 'Workflow Diagrams' },
    { id: 'stack', label: 'Technology Stack' },
    { id: 'decisions', label: 'Technical Decisions' },
    { id: 'highlights', label: 'Code & Lessons' },
  ],
};
