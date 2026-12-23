import type { Locale } from '../types/domain';

export interface Translations {
  brand: {
    appName: string;
    appSub: string;
    simulationBadge: string;
    skipToContent: string;
  };
  nav: {
    overview: string;
    cashier: string;
    sapPosting: string;
    caseStudy: string;
    menu: string;
  };
  controls: {
    resetDemo: string;
    resetDone: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    languageLabel: string;
    inspect: string;
    close: string;
    cancel: string;
    submit: string;
    save: string;
  };
  disclaimers: {
    simulationDisclaimer: string;
    omittedBranchesNote: string;
    confidentialityBannerTitle: string;
  };
  overview: {
    eyebrow: string;
    title: string;
    subtitle: string;
    quickTryTitle: string;
    quickTryStep1Title: string;
    quickTryStep1Desc: string;
    quickTryStep2Title: string;
    quickTryStep2Desc: string;
    quickTryStep3Title: string;
    quickTryStep3Desc: string;
    kpiDraftLpts: string;
    kpiCashierQueue: string;
    kpiReadySap: string;
    kpiIntegratedSap: string;
    kpiSubDraft: string;
    kpiSubCashier: string;
    kpiSubReadySap: string;
    kpiSubIntegrated: string;
    pipelineTitle: string;
    pipelineSubtitle: string;
    stageLpt: string;
    stageLptDesc: string;
    stageCashier: string;
    stageCashierDesc: string;
    stageVoucher: string;
    stageVoucherDesc: string;
    stageSap: string;
    stageSapDesc: string;
    previewTitle: string;
    previewAction: string;
    invariantBadge: (approved: number, vouchers: number) => string;
  };
  cashier: {
    title: string;
    subtitle: string;
    newLptBtn: string;
    lptSectionTitle: string;
    lptSectionDesc: string;
    voucherSectionTitle: string;
    voucherSectionDesc: string;
    filterAll: string;
    filterUnpaid: string;
    filterPaid: string;
    approveBtn: string;
    approvedTag: string;
    inApprovalTag: string;
    attachEvidenceBtn: string;
    markPaidBtn: string;
    paidTag: string;
    unpaidTag: string;
    readyForSapTag: string;
    integratedTag: string;
    awaitingVoucherEmpty: string;
    evidenceHint: string;
    evidenceModalTitle: string;
    evidenceInputLabel: string;
    evidenceInputPlaceholder: string;
    evidenceQuickLabel: string;
    createModalTitle: string;
    formTitle: string;
    formTitlePlaceholder: string;
    formPayee: string;
    formPayeePlaceholder: string;
    formCategory: string;
    formDepartment: string;
    formAmount: string;
    formDueDate: string;
    formNote: string;
    formNotePlaceholder: string;
    formRequiredMsg: string;
    formAmountMsg: string;
    ruleCallout: string;
  };
  sap: {
    title: string;
    subtitle: string;
    readyCardTitle: string;
    readyCardDesc: string;
    integratedCardTitle: string;
    integratedCardDesc: string;
    filterActiveHint: string;
    batchSyncBtn: (count: number) => string;
    singleSyncBtn: string;
    alreadySyncedTag: string;
    tableTitleReady: string;
    tableTitleIntegrated: string;
    emptyReady: string;
    emptyIntegrated: string;
    resultModalTitle: string;
    resultModalDesc: string;
    resultDocIdCol: string;
    resultVoucherCol: string;
    resultLptCol: string;
    resultTimestampCol: string;
    timelineTitle: string;
    timelineEmpty: string;
  };
  table: {
    lptCode: string;
    voucherCode: string;
    sapDocId: string;
    title: string;
    payee: string;
    category: string;
    amount: string;
    dueDate: string;
    lptStatus: string;
    paymentStatus: string;
    sapStatus: string;
    evidence: string;
    actions: string;
    notGenerated: string;
    notSynced: string;
    none: string;
  };
  drawer: {
    title: string;
    linkedLpt: string;
    linkedVoucher: string;
    sapRecord: string;
    evidenceFiles: string;
    noEvidence: string;
    noVoucherYet: string;
    approvedBy: string;
    paidConfirmedBy: string;
    syncedAt: string;
    referenceNote: string;
    department: string;
    strictRuleNote: string;
  };
  caseStudy: {
    title: string;
    subtitle: string;
    tabOverview: string;
    tabDiagrams: string;
    tabStack: string;
    tabHighlights: string;
    overviewHeading: string;
    contextHeading: string;
    problemHeading: string;
    knownFlowHeading: string;
    challengesHeading: string;
    approachHeading: string;
    diagramsHeading: string;
    invariantHeading: string;
    invariantBody: string;
    stackHeading: string;
    stackTableTech: string;
    stackTableRole: string;
    simStackHeading: string;
    decisionsHeading: string;
    decContext: string;
    decAlternatives: string;
    decWhy: string;
    decTradeOff: string;
    highlightsHeading: string;
    limitationsHeading: string;
    learnedHeading: string;
    confidentialityHeading: string;
    atAGlanceHeading: string;
    categoriesLabel: string;
    availabilityLabel: string;
    overviewParagraphs: string[];
    businessContext: string;
    problemSummary: string;
    knownWorkflow: string[];
    challenges: string[];
    solutionApproach: string[];
    limitations: string[];
    whatILearned: string[];
    confidentialityNote: string;
    availabilityNote: string;
  };
  footer: {
    simulationNote: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    brand: {
      appName: 'FinFlow Enterprise',
      appSub: 'LPT → Voucher → SAP',
      simulationBadge: 'Simulation Mode (Mock SAP)',
      skipToContent: 'Skip to main content',
    },
    nav: {
      overview: 'Workflow Overview',
      cashier: 'LPT & Cashier Queue',
      sapPosting: 'SAP Voucher Posting',
      caseStudy: 'Architecture & Case Study',
      menu: 'Navigation',
    },
    controls: {
      resetDemo: 'Reset Demo',
      resetDone: 'Mock data reset to initial state.',
      toggleThemeLight: 'Switch to light mode',
      toggleThemeDark: 'Switch to dark mode',
      languageLabel: 'Language',
      inspect: 'Inspect',
      close: 'Close',
      cancel: 'Cancel',
      submit: 'Create Mock LPT',
      save: 'Attach',
    },
    disclaimers: {
      simulationDisclaimer:
        'Interactive client-side simulation using mock data (Redux state, no database). Not production data.',
      omittedBranchesNote:
        'Failure and edge-case handling details are omitted for confidentiality.',
      confidentialityBannerTitle: 'Confidentiality Notice',
    },
    overview: {
      eyebrow: 'Project 02 · Interactive Workflow Simulation',
      title: 'Financial Document & Payment Workflow System',
      subtitle:
        'Explore a linear approval-to-payment workflow where each approved LPT (Lembar Pengantar Transaksi) generates strictly one payment voucher for Cashier processing and simulated SAP posting.',
      quickTryTitle: 'Recruiter Quick-Try Guide',
      quickTryStep1Title: '1. Create or Approve LPT',
      quickTryStep1Desc: 'Open LPT & Cashier Queue to create a mock LPT or approve an existing one (1:1 rule).',
      quickTryStep2Title: '2. Cashier Evidence & Paid',
      quickTryStep2Desc: 'Attach a mock receipt filename and mark the voucher Paid to queue it for SAP.',
      quickTryStep3Title: '3. Simulate SAP Posting',
      quickTryStep3Desc: 'Filter Ready vouchers, select single or batch items, and sync to Mock SAP.',
      kpiDraftLpts: 'In Approval LPTs',
      kpiCashierQueue: 'Cashier Queue (Unpaid)',
      kpiReadySap: 'Ready for SAP Posting',
      kpiIntegratedSap: 'Integrated with SAP',
      kpiSubDraft: 'Awaiting approval decision',
      kpiSubCashier: 'Needs evidence & Paid update',
      kpiSubReadySap: 'Paid vouchers ready to sync',
      kpiSubIntegrated: 'Mock SAP document recorded',
      pipelineTitle: 'Strict Linear 1:1 Workflow Pipeline',
      pipelineSubtitle:
        'Every transition moves strictly forward from LPT approval to Voucher generation, Cashier confirmation, and Mock SAP posting.',
      stageLpt: 'LPT',
      stageLptDesc: 'In Approval',
      stageCashier: 'Cashier Check',
      stageCashierDesc: 'Evidence & Paid',
      stageVoucher: 'Voucher (1:1)',
      stageVoucherDesc: '1 LPT = 1 Voucher',
      stageSap: 'Mock SAP Posting',
      stageSapDesc: 'Integrated',
      previewTitle: 'Transaction Register Preview',
      previewAction: 'Open Cashier Queue',
      invariantBadge: (approved, vouchers) =>
        `Approved LPTs: ${approved} · Vouchers: ${vouchers} (1:1 verified)`,
    },
    cashier: {
      title: 'LPT & Cashier Queue',
      subtitle:
        'Create mock LPT (Lembar Pengantar Transaksi) documents, approve them under the strict 1:1 voucher rule, attach payment evidence, and mark vouchers Paid for SAP posting.',
      newLptBtn: 'New Mock LPT',
      lptSectionTitle: 'LPT Approval Queue',
      lptSectionDesc:
        'Approving an LPT generates strictly one linked payment voucher assigned to Cashier Manager.',
      voucherSectionTitle: 'Cashier Manager Queue',
      voucherSectionDesc:
        'Attach at least one mock evidence filename (.pdf, .png, or .jpg) before marking a voucher Paid.',
      filterAll: 'All Vouchers',
      filterUnpaid: 'Unpaid',
      filterPaid: 'Paid / Ready',
      approveBtn: 'Approve LPT',
      approvedTag: 'Approved',
      inApprovalTag: 'In Approval',
      attachEvidenceBtn: 'Attach Evidence',
      markPaidBtn: 'Mark Paid',
      paidTag: 'Paid',
      unpaidTag: 'Unpaid',
      readyForSapTag: 'Ready for SAP Posting',
      integratedTag: 'Integrated with SAP',
      awaitingVoucherEmpty: 'Approve an LPT document above to generate its linked 1:1 voucher.',
      evidenceHint: 'Attach mock receipt first',
      evidenceModalTitle: 'Attach Mock Payment Evidence',
      evidenceInputLabel: 'Mock Evidence Filename (.pdf, .png, .jpg)',
      evidenceInputPlaceholder: 'e.g., receipt-001.pdf',
      evidenceQuickLabel: 'Quick preset filenames:',
      createModalTitle: 'Create New Mock LPT (Lembar Pengantar Transaksi)',
      formTitle: 'Document Title',
      formTitlePlaceholder: 'e.g., Facility Utility Settlement (mock)',
      formPayee: 'Illustrative Payee',
      formPayeePlaceholder: 'e.g., Illustrative Vendor E (mock)',
      formCategory: 'Category',
      formDepartment: 'Department Unit',
      formAmount: 'Illustrative Amount (IDR)',
      formDueDate: 'Target Date',
      formNote: 'Reference Note',
      formNotePlaceholder: 'Brief illustrative purpose (no real financial data)',
      formRequiredMsg: 'This field is required.',
      formAmountMsg: 'Enter a positive illustrative amount.',
      ruleCallout:
        'Strict 1:1 invariant enforced: each approved LPT produces exactly one Voucher. No duplicate vouchers can be created.',
    },
    sap: {
      title: 'Posting Voucher ke SAP (Simulation)',
      subtitle:
        'Review paid vouchers ready for ERP synchronization. Click either summary card below to toggle the table filter, then run single or batch posting to Mock SAP.',
      readyCardTitle: 'Ready for SAP Posting',
      readyCardDesc: 'Paid vouchers awaiting simulated SAP posting',
      integratedCardTitle: 'Integrated with SAP',
      integratedCardDesc: 'Posted vouchers with generated mock SAP document IDs',
      filterActiveHint: 'Active filter',
      batchSyncBtn: (count) => `Sync Selected to Mock SAP (${count})`,
      singleSyncBtn: 'Sync',
      alreadySyncedTag: 'Integrated',
      tableTitleReady: 'Vouchers Ready for SAP Posting',
      tableTitleIntegrated: 'Vouchers Integrated with SAP',
      emptyReady:
        'No paid vouchers are queued for SAP posting yet. Complete evidence and Mark Paid in LPT & Cashier Queue.',
      emptyIntegrated:
        'No vouchers have been posted to Mock SAP yet. Sync a ready voucher to inspect generated document IDs.',
      resultModalTitle: 'Mock SAP Posting Completed',
      resultModalDesc:
        'Simulated posting succeeded locally in Redux state. No external API call or database write occurred.',
      resultDocIdCol: 'Mock SAP Document ID',
      resultVoucherCol: 'Voucher Code',
      resultLptCol: 'Linked LPT',
      resultTimestampCol: 'Posting Timestamp',
      timelineTitle: 'Workflow Audit Timeline',
      timelineEmpty: 'State transitions performed during this session will appear here.',
    },
    table: {
      lptCode: 'LPT Code',
      voucherCode: 'Voucher Code',
      sapDocId: 'Mock SAP Doc ID',
      title: 'Description',
      payee: 'Illustrative Payee',
      category: 'Category',
      amount: 'Amount (Mock IDR)',
      dueDate: 'Target Date',
      lptStatus: 'LPT Status',
      paymentStatus: 'Payment',
      sapStatus: 'SAP Status',
      evidence: 'Evidence',
      actions: 'Actions',
      notGenerated: 'Pending approval',
      notSynced: 'Not synced',
      none: 'None',
    },
    drawer: {
      title: 'Transaction 1:1 Lineage Details',
      linkedLpt: 'LPT Document (Lembar Pengantar Transaksi)',
      linkedVoucher: 'Linked Payment Voucher (1:1)',
      sapRecord: 'Mock SAP Posting Record',
      evidenceFiles: 'Attached Mock Evidence',
      noEvidence: 'No mock evidence filenames attached yet.',
      noVoucherYet: 'Voucher has not been generated yet. Approve this LPT first.',
      approvedBy: 'Approved By',
      paidConfirmedBy: 'Paid Confirmed By',
      syncedAt: 'SAP Synced At',
      referenceNote: 'Reference Note',
      department: 'Department',
      strictRuleNote: '1:1 cardinality verified between LPT and Voucher.',
    },
    caseStudy: {
      title: 'Architecture & Case Study',
      subtitle:
        'Sanitized engineering documentation covering the original Laravel + SQL Server workflow, 1:1 entity integrity, technical decisions, and confidentiality boundaries.',
      tabOverview: 'Overview & Context',
      tabDiagrams: 'Diagrams & 1:1 Rule',
      tabStack: 'Tech Stack & Decisions',
      tabHighlights: 'Highlights & Confidentiality',
      overviewHeading: 'Overview',
      contextHeading: 'Business Context',
      problemHeading: 'Problem Statement',
      knownFlowHeading: 'Known Forward Workflow',
      challengesHeading: 'Technical Challenges',
      approachHeading: 'Solution Approach',
      diagramsHeading: 'Workflow & Entity State Diagrams',
      invariantHeading: 'Strict 1:1 LPT-to-Voucher Invariant',
      invariantBody:
        'Each LPT (Lembar Pengantar Transaksi) document may generate strictly one payment voucher upon approval. In both the backend concept and this client-side Redux Toolkit simulation, guards prevent approving an already-linked LPT or creating detached duplicate vouchers.',
      stackHeading: 'Original Enterprise System Stack',
      stackTableTech: 'Technology',
      stackTableRole: 'Role in Workflow',
      simStackHeading: 'Interactive Simulation Stack',
      decisionsHeading: 'Important Technical Decisions',
      decContext: 'Context',
      decAlternatives: 'Alternatives Considered',
      decWhy: 'Why Chosen',
      decTradeOff: 'Trade-off',
      highlightsHeading: 'Implementation Highlights',
      limitationsHeading: 'Limitations',
      learnedHeading: 'What I Learned',
      confidentialityHeading: 'Confidentiality & Disclosure Boundaries',
      atAGlanceHeading: 'At a Glance',
      categoriesLabel: 'Categories',
      availabilityLabel: 'Availability',
      overviewParagraphs: [
        'This internal system coordinates a structured approval-to-payment flow spanning document approval, voucher creation, cashier manager execution, payment evidence tracking, and ERP synchronization.',
        'Starting from an LPT (Lembar Pengantar Transaksi) document in approval, each approved LPT generates strictly one linked payment voucher (1:1 relationship) assigned to the Cashier Manager.',
        'Once payment evidence is attached and status is marked Paid, voucher data integrates with SAP. The interactive routes in this workspace let you step through that exact forward progression using client-side Redux Toolkit state.',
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
      limitations: [
        'Failure and edge-case handling details are omitted for confidentiality.',
        'This interactive simulation models mock document titles, illustrative amounts, and mock receipt filenames — no real financial data, SAP endpoints, or database tables are exposed.',
        'Specific role responsibilities performed personally versus by the wider team are pending final confirmation.',
      ],
      whatILearned: [
        'Designing clear state transitions and strict 1:1 entity integrity inside business workflows.',
        'Structuring approval, cashier management, and evidence attachment flows with Laravel, Blade, Vite, and SQL Server.',
        'Planning clean boundaries for integrating internal applications with enterprise ERP systems such as SAP.',
      ],
      confidentialityNote:
        'This is an internal enterprise system. Company names, document numbers, transaction amounts, endpoints, and internal configurations have been anonymized and generalized, and diagrams were redrawn for this portfolio. Failure and edge-case handling details are omitted for confidentiality.',
      availabilityNote:
        'Internal enterprise system — sanitized case study with client-side interactive simulation',
    },
    footer: {
      simulationNote: 'Sanitized portfolio simulation · Zero backend / No live SAP API',
    },
  },
  id: {
    brand: {
      appName: 'FinFlow Enterprise',
      appSub: 'LPT → Voucher → SAP',
      simulationBadge: 'Mode Simulasi (Mock SAP)',
      skipToContent: 'Lewati ke konten utama',
    },
    nav: {
      overview: 'Ringkasan Alur Kerja',
      cashier: 'Antrean LPT & Kasir',
      sapPosting: 'Posting Voucher ke SAP',
      caseStudy: 'Arsitektur & Studi Kasus',
      menu: 'Navigasi',
    },
    controls: {
      resetDemo: 'Reset Demo',
      resetDone: 'Data simulasi dikembalikan ke kondisi awal.',
      toggleThemeLight: 'Ganti ke mode terang',
      toggleThemeDark: 'Ganti ke mode gelap',
      languageLabel: 'Bahasa',
      inspect: 'Detail',
      close: 'Tutup',
      cancel: 'Batal',
      submit: 'Buat LPT Simulasi',
      save: 'Lampirkan',
    },
    disclaimers: {
      simulationDisclaimer:
        'Simulasi interaktif sisi klien menggunakan data tiruan (state Redux, tanpa basis data). Bukan data produksi.',
      omittedBranchesNote:
        'Detail penanganan kegagalan dan kasus khusus disamarkan demi kerahasiaan.',
      confidentialityBannerTitle: 'Catatan Kerahasiaan',
    },
    overview: {
      eyebrow: 'Proyek 02 · Simulasi Alur Kerja Interaktif',
      title: 'Sistem Alur Kerja Dokumen Keuangan & Pembayaran',
      subtitle:
        'Jelajahi alur persetujuan hingga pembayaran secara linear: setiap LPT (Lembar Pengantar Transaksi) yang disetujui menghasilkan tepat satu voucher pembayaran untuk proses Kasir dan simulasi posting SAP.',
      quickTryTitle: 'Panduan Coba Cepat Perekrut',
      quickTryStep1Title: '1. Buat atau Setujui LPT',
      quickTryStep1Desc: 'Buka Antrean LPT & Kasir untuk membuat LPT tiruan atau menyetujui dokumen (aturan 1:1).',
      quickTryStep2Title: '2. Bukti Bayar & Status Lunas',
      quickTryStep2Desc: 'Lampirkan nama file bukti tiruan dan tandai Paid agar siap masuk antrean SAP.',
      quickTryStep3Title: '3. Simulasi Posting SAP',
      quickTryStep3Desc: 'Saring voucher siap posting, pilih satuan atau batch, lalu sinkronkan ke Mock SAP.',
      kpiDraftLpts: 'LPT Menunggu Persetujuan',
      kpiCashierQueue: 'Antrean Kasir (Belum Lunas)',
      kpiReadySap: 'Siap Posting ke SAP',
      kpiIntegratedSap: 'Terintegrasi ke SAP',
      kpiSubDraft: 'Menunggu persetujuan',
      kpiSubCashier: 'Perlu bukti & konfirmasi Paid',
      kpiSubReadySap: 'Voucher Paid siap disinkronkan',
      kpiSubIntegrated: 'ID dokumen Mock SAP tercatat',
      pipelineTitle: 'Alur Kerja Linear 1:1',
      pipelineSubtitle:
        'Setiap transisi berjalan maju dari persetujuan LPT menuju pembuatan Voucher, verifikasi Kasir, hingga simulasi posting SAP.',
      stageLpt: 'LPT',
      stageLptDesc: 'Dalam Persetujuan',
      stageCashier: 'Pemeriksaan Kasir',
      stageCashierDesc: 'Bukti & Paid',
      stageVoucher: 'Voucher (1:1)',
      stageVoucherDesc: '1 LPT = 1 Voucher',
      stageSap: 'Posting Mock SAP',
      stageSapDesc: 'Terintegrasi',
      previewTitle: 'Pratinjau Register Transaksi',
      previewAction: 'Buka Antrean Kasir',
      invariantBadge: (approved, vouchers) =>
        `LPT Disetujui: ${approved} · Voucher: ${vouchers} (1:1 terverifikasi)`,
    },
    cashier: {
      title: 'Antrean LPT & Kasir',
      subtitle:
        'Buat dokumen LPT (Lembar Pengantar Transaksi) simulasi, setujui dengan aturan ketat 1:1 terhadap voucher, lampirkan bukti pembayaran, dan tandai Paid untuk antrean SAP.',
      newLptBtn: 'LPT Simulasi Baru',
      lptSectionTitle: 'Antrean Persetujuan LPT',
      lptSectionDesc:
        'Menyetujui satu LPT menghasilkan tepat satu voucher pembayaran untuk Manajer Kasir.',
      voucherSectionTitle: 'Antrean Manajer Kasir',
      voucherSectionDesc:
        'Lampirkan minimal satu nama file bukti tiruan (.pdf, .png, atau .jpg) sebelum menandai voucher Paid.',
      filterAll: 'Semua Voucher',
      filterUnpaid: 'Belum Lunas',
      filterPaid: 'Paid / Siap SAP',
      approveBtn: 'Setujui LPT',
      approvedTag: 'Disetujui',
      inApprovalTag: 'Dalam Persetujuan',
      attachEvidenceBtn: 'Lampirkan Bukti',
      markPaidBtn: 'Tandai Paid',
      paidTag: 'Paid',
      unpaidTag: 'Unpaid',
      readyForSapTag: 'Siap Posting ke SAP',
      integratedTag: 'Terintegrasi ke SAP',
      awaitingVoucherEmpty: 'Setujui dokumen LPT di atas untuk menghasilkan voucher 1:1 yang terhubung.',
      evidenceHint: 'Lampirkan bukti tiruan dulu',
      evidenceModalTitle: 'Lampirkan Bukti Pembayaran Simulasi',
      evidenceInputLabel: 'Nama File Bukti Tiruan (.pdf, .png, .jpg)',
      evidenceInputPlaceholder: 'contoh: receipt-001.pdf',
      evidenceQuickLabel: 'Pilihan cepat nama file:',
      createModalTitle: 'Buat LPT Simulasi Baru (Lembar Pengantar Transaksi)',
      formTitle: 'Judul Dokumen',
      formTitlePlaceholder: 'contoh: Pembayaran Utilitas Fasilitas (mock)',
      formPayee: 'Penerima Ilustratif',
      formPayeePlaceholder: 'contoh: Vendor Ilustratif E (mock)',
      formCategory: 'Kategori',
      formDepartment: 'Unit Departemen',
      formAmount: 'Nominal Ilustratif (IDR)',
      formDueDate: 'Tanggal Target',
      formNote: 'Catatan Referensi',
      formNotePlaceholder: 'Keterangan singkat ilustratif (bukan data keuangan asli)',
      formRequiredMsg: 'Kolom ini wajib diisi.',
      formAmountMsg: 'Masukkan nominal ilustratif bernilai positif.',
      ruleCallout:
        'Aturan ketat 1:1 aktif: setiap LPT yang disetujui hanya menghasilkan tepat satu Voucher. Voucher duplikat tidak diizinkan.',
    },
    sap: {
      title: 'Posting Voucher ke SAP (Simulasi)',
      subtitle:
        'Tinjau voucher Paid yang siap disinkronkan ke ERP. Klik salah satu kartu ringkasan untuk memfilter tabel, lalu lakukan posting satuan atau batch ke Mock SAP.',
      readyCardTitle: 'Siap Posting ke SAP',
      readyCardDesc: 'Voucher Paid yang menunggu simulasi posting SAP',
      integratedCardTitle: 'Terintegrasi ke SAP',
      integratedCardDesc: 'Voucher yang sudah tercatat dengan ID dokumen Mock SAP',
      filterActiveHint: 'Filter aktif',
      batchSyncBtn: (count) => `Sinkronkan Pilihan ke Mock SAP (${count})`,
      singleSyncBtn: 'Sync',
      alreadySyncedTag: 'Terintegrasi',
      tableTitleReady: 'Voucher Siap Posting ke SAP',
      tableTitleIntegrated: 'Voucher Terintegrasi ke SAP',
      emptyReady:
        'Belum ada voucher Paid yang siap diposting ke SAP. Lengkapi bukti dan tandai Paid di Antrean LPT & Kasir.',
      emptyIntegrated:
        'Belum ada voucher yang diposting ke Mock SAP. Lakukan sync pada voucher siap posting untuk melihat ID dokumen.',
      resultModalTitle: 'Posting Mock SAP Selesai',
      resultModalDesc:
        'Simulasi posting berhasil disimpan di state Redux lokal. Tidak ada panggilan API eksternal atau penulisan basis data.',
      resultDocIdCol: 'ID Dokumen Mock SAP',
      resultVoucherCol: 'Kode Voucher',
      resultLptCol: 'LPT Terhubung',
      resultTimestampCol: 'Waktu Posting',
      timelineTitle: 'Linimasa Audit Alur Kerja',
      timelineEmpty: 'Transisi state selama sesi ini akan ditampilkan di sini.',
    },
    table: {
      lptCode: 'Kode LPT',
      voucherCode: 'Kode Voucher',
      sapDocId: 'ID Dokumen Mock SAP',
      title: 'Deskripsi',
      payee: 'Penerima Ilustratif',
      category: 'Kategori',
      amount: 'Nominal (Mock IDR)',
      dueDate: 'Tanggal Target',
      lptStatus: 'Status LPT',
      paymentStatus: 'Pembayaran',
      sapStatus: 'Status SAP',
      evidence: 'Bukti',
      actions: 'Aksi',
      notGenerated: 'Menunggu persetujuan',
      notSynced: 'Belum disinkronkan',
      none: 'Belum ada',
    },
    drawer: {
      title: 'Detail Relasi Transaksi 1:1',
      linkedLpt: 'Dokumen LPT (Lembar Pengantar Transaksi)',
      linkedVoucher: 'Voucher Pembayaran Terhubung (1:1)',
      sapRecord: 'Catatan Posting Mock SAP',
      evidenceFiles: 'Bukti Pembayaran Tiruan',
      noEvidence: 'Belum ada nama file bukti tiruan yang dilampirkan.',
      noVoucherYet: 'Voucher belum dibuat. Setujui LPT ini terlebih dahulu.',
      approvedBy: 'Disetujui Oleh',
      paidConfirmedBy: 'Dikonfirmasi Paid Oleh',
      syncedAt: 'Waktu Sync SAP',
      referenceNote: 'Catatan Referensi',
      department: 'Departemen',
      strictRuleNote: 'Kardinalitas 1:1 terverifikasi antara LPT dan Voucher.',
    },
    caseStudy: {
      title: 'Arsitektur & Studi Kasus',
      subtitle:
        'Dokumentasi teknis tersanitasi mengenai alur kerja Laravel + SQL Server, integritas entitas 1:1, keputusan teknis, serta batas kerahasiaan.',
      tabOverview: 'Ringkasan & Konteks',
      tabDiagrams: 'Diagram & Aturan 1:1',
      tabStack: 'Teknologi & Keputusan',
      tabHighlights: 'Sorotan & Kerahasiaan',
      overviewHeading: 'Ringkasan',
      contextHeading: 'Konteks Bisnis',
      problemHeading: 'Rumusan Masalah',
      knownFlowHeading: 'Alur Kerja Maju yang Diketahui',
      challengesHeading: 'Tantangan Teknis',
      approachHeading: 'Pendekatan Solusi',
      diagramsHeading: 'Diagram Alur Kerja & Status Entitas',
      invariantHeading: 'Aturan Ketat 1:1 LPT terhadap Voucher',
      invariantBody:
        'Setiap dokumen LPT (Lembar Pengantar Transaksi) hanya dapat menghasilkan tepat satu voucher pembayaran saat disetujui. Baik pada konsep backend maupun simulasi Redux Toolkit sisi klien ini, validasi mencegah persetujuan ulang atau pembuatan voucher duplikat.',
      stackHeading: 'Stack Sistem Enterprise Asli',
      stackTableTech: 'Teknologi',
      stackTableRole: 'Peran dalam Alur Kerja',
      simStackHeading: 'Stack Simulasi Interaktif',
      decisionsHeading: 'Keputusan Teknis Penting',
      decContext: 'Konteks',
      decAlternatives: 'Alternatif yang Dipertimbangkan',
      decWhy: 'Alasan Dipilih',
      decTradeOff: 'Trade-off',
      highlightsHeading: 'Sorotan Implementasi',
      limitationsHeading: 'Keterbatasan',
      learnedHeading: 'Pelajaran yang Diperoleh',
      confidentialityHeading: 'Batas Kerahasiaan & Pengungkapan',
      atAGlanceHeading: 'Sekilas Proyek',
      categoriesLabel: 'Kategori',
      availabilityLabel: 'Ketersediaan',
      overviewParagraphs: [
        'Sistem internal ini mengoordinasikan alur persetujuan hingga pembayaran secara terstruktur mulai dari persetujuan dokumen, pembuatan voucher, eksekusi manajer kasir, pelacakan bukti bayar, hingga sinkronisasi ERP.',
        'Berawal dari dokumen LPT (Lembar Pengantar Transaksi) yang sedang dalam proses persetujuan, setiap LPT yang disetujui menghasilkan tepat satu voucher pembayaran (relasi 1:1) yang ditugaskan kepada Manajer Kasir.',
        'Setelah bukti pembayaran dilampirkan dan status diperbarui menjadi Paid, data voucher diintegrasikan ke SAP. Halaman interaktif pada aplikasi ini memungkinkan Anda mencoba alur maju tersebut menggunakan state Redux Toolkit sisi klien.',
      ],
      businessContext:
        'Tim keuangan memerlukan serah terima yang terkontrol dan dapat diaudit dari permintaan pembayaran yang disetujui hingga eksekusi kasir serta pencatatan ERP agar data keuangan hilir tetap konsisten.',
      problemSummary:
        'Serah terima keuangan lintas peran berisiko memicu duplikasi voucher, bukti pembayaran yang hilang, dan ketidaksesuaian catatan ERP apabila persetujuan, pelacakan pembayaran, dan sinkronisasi SAP tidak diikat pada transisi status eksplisit.',
      knownWorkflow: [
        'Dokumen LPT (Lembar Pengantar Transaksi) memasuki proses persetujuan (in approval).',
        'Setelah disetujui, sistem membuat voucher pembayaran secara otomatis.',
        'Satu LPT menghasilkan tepat satu voucher (relasi 1:1 ditegakkan).',
        'Daftar pembayaran ditugaskan kepada Manajer Kasir.',
        'Manajer Kasir memantau dan mengelola status pembayaran unpaid / paid.',
        'File bukti pembayaran dapat diunggah dan ditautkan ke voucher.',
        'Setelah berhasil, data voucher diintegrasikan ke SAP.',
      ],
      challenges: [
        'Menegakkan integritas 1:1 antara dokumen LPT yang disetujui dan voucher yang dihasilkan.',
        'Memisahkan tanggung jawab peran antara persetujuan, pengelolaan pembayaran kasir, dan integrasi ERP.',
        'Memastikan bukti pembayaran dicatat sebelum menyelesaikan pembaruan status pembayaran.',
        'Mengoordinasikan integrasi REST API keluar menuju SAP setelah pembayaran berhasil.',
      ],
      solutionApproach: [
        'Memodelkan status inti secara eksplisit pada persetujuan LPT, pembayaran Voucher, dan integrasi SAP.',
        'Mengimplementasikan logika backend Laravel dan tampilan Blade yang dibundel Vite dengan Microsoft SQL Server.',
        'Menempatkan voucher yang disetujui langsung ke daftar pembayaran Manajer Kasir beserta kontrol bukti.',
        'Menjalankan integrasi REST API SAP setelah konfirmasi pembayaran berhasil.',
      ],
      limitations: [
        'Detail penanganan kegagalan dan kasus khusus disamarkan demi kerahasiaan.',
        'Simulasi interaktif ini hanya menggunakan judul dokumen, nominal ilustratif, dan nama file bukti tiruan — tidak ada data keuangan asli, endpoint SAP, atau tabel basis data yang ditampilkan.',
        'Rincian tanggung jawab pribadi dibandingkan kontribusi tim secara keseluruhan masih menunggu konfirmasi akhir.',
      ],
      whatILearned: [
        'Merancang transisi status yang jelas dan integritas entitas 1:1 pada alur kerja bisnis.',
        'Menyusun alur persetujuan, manajemen kasir, dan lampiran bukti dengan Laravel, Blade, Vite, dan SQL Server.',
        'Merencanakan batas integrasi yang rapi antara aplikasi internal dan sistem ERP enterprise seperti SAP.',
      ],
      confidentialityNote:
        'Ini adalah sistem internal enterprise. Nama perusahaan, nomor dokumen, nominal transaksi, endpoint, dan konfigurasi internal telah dianonimkan serta digeneralisasi, dan diagram digambar ulang untuk portofolio ini. Detail penanganan kegagalan dan kasus khusus disamarkan demi kerahasiaan.',
      availabilityNote:
        'Sistem internal enterprise — studi kasus tersanitasi dengan simulasi interaktif sisi klien',
    },
    footer: {
      simulationNote: 'Simulasi portofolio tersanitasi · Tanpa backend / Tanpa API SAP langsung',
    },
  },
};

export function formatIdr(amount: number, locale: Locale): string {
  const formatted = new Intl.NumberFormat(locale === 'id' ? 'id-ID' : 'en-US').format(amount);
  return `Rp ${formatted}`;
}
