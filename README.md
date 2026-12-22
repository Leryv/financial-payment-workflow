# Project 02 — Financial Document & Payment Workflow System

Case study specification and AI-ready scaffold for **Financial Document & Payment Workflow System** (`financial-payment-workflow`), designed for 100% client-side interactive deployment on **Vercel** with **Redux Toolkit** (no backend, no database).

> **Disclosure:** `sanitized-only` | **Confidential:** `true`
> **Availability:** Internal enterprise system — sanitized case study with client-side interactive simulation blueprint.

## Summary

An approval-to-payment workflow built with Laravel and SQL Server: approved documents generate vouchers, cashier managers track payments and evidence, and completed vouchers integrate with SAP.

## Known Stack (Original System)

- Laravel, Vite, Blade, Microsoft SQL Server, REST API (SAP integration)

## Known Workflow

1. An **LPT** document (*Lembar Pengantar Transaksi*) enters the approval process.
2. Upon approval, a voucher is generated (**strict 1:1 relationship** — one LPT produces exactly one voucher).
3. The payment list is assigned to the cashier manager, who manages `unpaid` / `paid` statuses.
4. Payment evidence can be uploaded.
5. Once successful, voucher data is integrated with **SAP**.

> *Failure and edge-case handling details are omitted for confidentiality.*

## Planned Interactive Redux Demo (`workflowSlice.ts`)

- Seed 3–4 mock LPT documents in `in approval` state.
- **Step 1 — Approve LPT:** automatically creates exactly 1 linked Voucher (`unpaid`) assigned to Cashier Manager (1:1 rule enforced inside Redux reducer).
- **Step 2 — Cashier Manager View:** attach a mock payment evidence filename (e.g., `receipt-001.pdf`) and mark status as **Paid**.
- **Step 3 — Sync to SAP:** simulated client-side transition to `Integrated with SAP`.
- **Reset Mock Data** button restoring deterministic initial seed state.

## Required SVG Diagrams

1. **Workflow Swimlane** — Lanes: Requester/Approver · System · Cashier Manager · SAP.
2. **Entity & State Flow** — `LPT (1) → Voucher (1) → Payment List → Evidence → SAP`.

## AI Agent Configuration

- `.agents/rules/project-standards.md` — Always-on Antigravity workspace rules
- `.agents/skills/` & `.claude/skills/` — `content-sanitization-guard`, `lpt-voucher-sap-workflow`
- `.claude/commands/` — `/check` and `/sanitize`
