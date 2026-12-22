---
name: lpt-voucher-sap-workflow
description: >-
  Use this skill when implementing or testing workflowSlice.ts, LPT approval,
  1:1 voucher generation, Cashier Manager payment evidence handling, SAP sync
  simulation, or Swimlane/Entity-State SVG diagrams in Project 02.
---

# LPT-to-Voucher-to-SAP Workflow Skill

## State Machine (`src/store/workflowSlice.ts`)

Only implement the known, confirmed states:

1. **LPT document:** `in_approval` -> `approved`
2. **Voucher (1:1 with LPT):** created automatically when LPT is approved; payment state `unpaid` -> `paid`
3. **Payment evidence:** mock filename (e.g., `receipt-001.pdf`) attached prior to or during marking `paid`
4. **SAP integration:** `not_synced` -> `integrated_with_sap` (allowed only after voucher is `paid`)

## Invariants

- Approving an already-approved LPT MUST be a no-op (never create a second Voucher).
- `syncToSap` MUST require `paymentStatus === 'paid'`.
- `resetMockData` MUST restore deterministic seed LPT documents and clear vouchers.
- Cover duplicate-approval prevention, evidence attachment, SAP sync transition, and reset in `store.test.ts`.
