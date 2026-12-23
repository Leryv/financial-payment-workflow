# Financial Document & Payment Workflow System

Standalone, **100% client-side** multi-route interactive case study and workflow simulator for **Andika Ibnu Mubarok**'s portfolio (`financial-payment-workflow`), built with **React, TypeScript, Ant Design v5, React Router v6, Redux Toolkit, Tailwind CSS, and Vite** for static deployment on **Vercel**.

- **Live Demo:** https://financial-payment-workflow.vercel.app
- **Theme:** Corporate Navy Blue, Amber Accent & White (Light & Dark mode)
- **Languages:** Bilingual **English (`EN`)** & **Bahasa Indonesia (`ID`)** via Redux Toolkit (`localStorage`: `andika_locale`, `andika_theme`)

> **Disclosure:** `sanitized-only` | **Confidential:** `true`
> **Availability:** Internal enterprise system — sanitized case study with client-side interactive simulation.
>
> **Simulation Disclaimer:** *Interactive client-side simulation using mock data (Redux state, no database). Not production data.*
>
> **Confidentiality Note:** *Failure and edge-case handling details are omitted for confidentiality.*

## Multi-Route Interactive Experience

| Route | Screen | Highlights |
| --- | --- | --- |
| `/` | **Workflow Overview** | Corporate navy hero, guided 3-step Recruiter Quick-Try bar, 4 live KPI `Statistic` cards, linear 1:1 `Steps` pipeline (`LPT` → `Cashier Check` → `Voucher 1:1` → `Mock SAP`), prominent confidentiality notice, and transaction register preview with detail drawer |
| `/cashier` | **LPT & Cashier Queue** | `+ New Mock LPT` (*Lembar Pengantar Transaksi*) modal form, strict 1:1 LPT-to-Voucher enforcement, Cashier Manager voucher queue (`All` / `Unpaid` / `Paid`), mock payment evidence attachment, and `Mark Paid` transition |
| `/sap-posting` | **Posting Voucher ke SAP (Simulation)** | `Simulation Mode (Mock SAP)` badge, two clickable summary filter cards (`Ready for SAP Posting` vs `Integrated with SAP`), batch selection sync + per-row single sync, result modal with generated mock `SAP-MOCK-2026-XXXX` IDs, audit timeline, and lineage drawer |
| `/case-study` | **Architecture & Case Study** | Tabbed bilingual technical write-up preserving both hand-authored SVG diagrams, 1:1 invariant explanation, tech stack table, decision records, limitations, and confidentiality note |

## Known Workflow (Sanitized & Linear)

1. An **LPT** document (*Lembar Pengantar Transaksi*) enters the approval process (`in approval`).
2. Upon approval, a voucher is generated (**strict 1:1 relationship** — one LPT produces exactly one voucher).
3. The payment list is assigned to the Cashier Manager, who manages `unpaid` / `paid` statuses and attaches payment evidence.
4. Once successful, voucher data is integrated with **SAP** (`Integrated with SAP` — simulated client-side).

Zero invented rejection, retry, or reversal branches are added; `statusConfirmed: false` and `contributionConfirmed: false` badges remain hidden.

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
| `npm run build` | Typecheck + Vite production build into `dist/` (with `vendor` chunk splitting) |
| `npm run preview` | Preview production bundle locally |
| `npm run check:content` | Scan `src/`, `src/data/`, and `dist/` for banned words, confidential names, `TODO_`, and sensitive patterns |
| `npm run check` | Full gate: `lint && typecheck && test && build && check:content` |

## Deploy on Vercel

Imported directly from `Leryv/financial-payment-workflow` (`main` branch), Framework Preset: **Vite** (`npm run build` → `dist/`). `vercel.json` handles SPA rewrites for all sub-routes (`/cashier`, `/sap-posting`, `/case-study`), security headers, and asset caching.

## AI Agent Configuration

- `.agents/rules/project-standards.md` — Always-on Antigravity workspace rules
- `.agents/skills/` & `.claude/skills/` — `content-sanitization-guard`, `lpt-voucher-sap-workflow`, `vercel-static-qa`
- `.claude/commands/` — `/check` and `/sanitize`
