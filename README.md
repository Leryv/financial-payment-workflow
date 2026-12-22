# Project 02 — Financial Document & Payment Workflow System

Standalone, **100% client-side** interactive case study and Redux Toolkit workflow simulation for **Andika Ibnu Mubarok**'s portfolio (`financial-payment-workflow`), configured for static deployment on **Vercel**.

> **Disclosure:** `sanitized-only` | **Confidential:** `true`
> **Availability:** Internal enterprise system — sanitized case study with client-side interactive simulation.
>
> **Simulation Disclaimer:** *Interactive client-side simulation using mock data (Redux state, no database). Not production data.*
>
> **Confidentiality Note:** *Failure and edge-case handling details are omitted for confidentiality.*

## Case Study Overview

An approval-to-payment workflow built with **Laravel**, **Blade**, **Vite**, **Microsoft SQL Server**, and **REST API (SAP integration)**: approved **LPT** (*Lembar Pengantar Transaksi*) documents generate vouchers (**strict 1:1**), cashier managers track payment statuses and attach payment evidence, and completed vouchers integrate with **SAP**.

### Known Workflow

1. An **LPT** document (*Lembar Pengantar Transaksi*) enters the approval process (`in approval`).
2. Upon approval, a voucher is generated (**strict 1:1 relationship** — one LPT produces exactly one voucher).
3. The payment list is assigned to the Cashier Manager, who manages `unpaid` / `paid` statuses.
4. Payment evidence can be uploaded (simulated filename attachment).
5. Once successful, voucher data is integrated with **SAP** (`Integrated with SAP`).

## Interactive Redux Toolkit Workflow (`src/store/workflowSlice.ts`)

- **Step 1 — LPT Approval Queue:** 4 mock LPT documents in `in_approval` state. Clicking **Approve LPT** generates **exactly 1** linked Voucher (`unpaid`) assigned to Cashier Manager (duplicate approvals blocked inside the reducer with a live `1:1 verified` invariant badge).
- **Step 2 — Cashier Manager View:** Filter vouchers (`All` / `Unpaid` / `Paid`), attach a mock evidence filename (e.g., `receipt-001.pdf`), and mark **Paid** (requires evidence first).
- **Step 3 — Sync to SAP:** Simulated client-side transition to `Integrated with SAP` (requires `paid` status first).
- **Workflow Timeline & Reset Mock Data:** Chronological event log of every transition plus deterministic reset clearing `localStorage`.

## Project Structure

```text
02-financial-payment-workflow/
├─ .agents/                  # Antigravity rules & AI skills
├─ .claude/                  # Claude Code memory, skills & slash commands
├─ AGENTS.md / CLAUDE.md     # Agent instructions
├─ scripts/check-content.ts  # Banned-word, TODO_ & sensitive-pattern scanner
├─ src/
│  ├─ components/
│  │  ├─ case-study/         # AtAGlance, TableOfContents, DecisionRecordCard, ConfidentialNote
│  │  ├─ demos/              # FinancialWorkflowDemo, WorkflowToolbar, LptApprovalPanel, CashierVoucherPanel, WorkflowTimelinePanel
│  │  ├─ diagrams/           # DiagramFigure, WorkflowSwimlaneDiagram, EntityStateFlowDiagram
│  │  └─ layout/             # SkipLink, SiteHeader, ThemeToggle, SiteFooter, ContactLinks
│  ├─ data/                  # profile.ts, project02.ts
│  ├─ lib/                   # visibility.ts (badge, link & consent gates)
│  ├─ store/                 # index.ts (store + localStorage sync), workflowSlice.ts
│  ├─ styles/globals.css     # Stone + blue design tokens, light/dark, focus, reduced-motion
│  └─ types/domain.ts        # Strict TypeScript domain models
├─ tests/                    # store.test.ts, content.test.ts, demo.test.tsx
└─ vercel.json               # Security headers, asset caching & SPA fallback rewrite
```

> **Note:** `Laravel`, `Blade`, `Vite`, `Microsoft SQL Server`, and `REST API (SAP integration)` describe the sanitized enterprise system. `React`, `TypeScript`, `Redux Toolkit`, `Tailwind CSS`, and `Vite` power this **client-side simulation app**.

## Local Development & Quality Checks

```bash
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run lint` | Run ESLint (TypeScript + React Hooks + `jsx-a11y`) |
| `npm run typecheck` | Run `tsc --noEmit` (`strict: true`, `noUncheckedIndexedAccess: true`) |
| `npm run test` | Run Vitest unit & component tests |
| `npm run build` | Typecheck + Vite production build into `dist/` |
| `npm run preview` | Preview production bundle locally |
| `npm run check:content` | Scan `src/data/` and `dist/` for banned words, `TODO_`, and sensitive patterns |
| `npm run check` | Full gate: `lint && typecheck && test && build && check:content` |

## Deploy on Vercel

1. Push this standalone repository's `main` branch to its GitHub repository (e.g., `Leryv/financial-payment-workflow`).
2. In Vercel, import that repository directly.
3. Preset: **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Deploy — `vercel.json` is already configured.

## AI Agent Configuration

- `.agents/rules/project-standards.md` — Always-on Antigravity workspace rules
- `.agents/skills/` & `.claude/skills/` — `content-sanitization-guard`, `lpt-voucher-sap-workflow`, `vercel-static-qa`
- `.claude/commands/` — `/check` and `/sanitize`
