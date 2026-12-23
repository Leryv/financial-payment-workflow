# DESIGN.md — Financial Payment Workflow Portal

Design specification for `financial-payment-workflow`: a **Two-Tier Corporate Financial ERP Document Portal** structured around sharp hairline rules, flat ledger surfaces, and restrained semantic indicators.

## 1. Layout Architecture

- **No desktop left sidebar.** Desktop navigation uses a two-tier top bar aligned inside a `1280px` (`max-w-page`) container:
  - **Tier 1 (`48px` corporate navy bar)**: `2px` amber top accent (`#F59E0B`), minimal flat geometric SVG ledger mark (`LedgerMark`), brand title, quiet `Simulation Mode (Mock SAP)` pill, `EN | ID` segmented switcher, Light/Dark theme toggle, and `Reset Demo` action.
  - **Tier 2 (`42px` surface tab bar)**: horizontal navigation tabs (`Workflow Overview`, `LPT & Cashier Queue` with pending count, `SAP Voucher Posting` with ready count, `Architecture & Case Study`) with a `2px` bottom active indicator (`#183F6F` light / `#60A5FA` dark).
- **Mobile navigation (`< md`)**: collapses Tier 2 tabs into a left-anchored Ant Design `Drawer` triggered from Tier 1.
- **Page rhythm**:
  - `/` (`OverviewPage`): flat editorial header directly on the canvas, slim 3-step `divide-x` recruiter quick-try strip, unified 4-stage hairline-divided pipeline & live metric strip, quiet inline confidentiality bar, and a single fused Transaction Register table frame.
  - `/cashier` (`CashierPage`): flat header with `+ New Mock LPT` action, slim inline `1:1 verified` invariant bar, and two fused table frames (LPT Approval Queue and Cashier Manager Queue with flush `Segmented` filter).
  - `/sap-posting` (`SapPostingPage`): flat header, fused 2-segment ledger filter switcher (`Ready for SAP Posting` / `Integrated with SAP`) mounted directly over the posting table, quiet inline confidentiality bar, and a compact monospace event log panel.
  - `/case-study` (`CaseStudyPage`): flat header, tabbed documentation frame (`Overview & Context`, `Diagrams & 1:1 Rule`, `Tech Stack & Decisions`, `Highlights & Confidentiality`), and an `At a Glance` hairline key-value metadata sheet.

## 2. Typography

Self-hosted variable fonts loaded via `@fontsource-variable/*` in `src/main.tsx`:

- **Sans UI**: `Plus Jakarta Sans Variable` (`ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`)
- **Monospace / Codes / Figures**: `JetBrains Mono Variable` (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`)
- **Numeric alignment**: `.tabular-nums` (`font-variant-numeric: tabular-nums`) applied to all KPI counters, stage indices, IDR amounts, document codes (`LPT-MOCK-*`, `VCH-MOCK-*`, `SAP-MOCK-*`), and timestamps.
- **Headings**: tightened tracking (`letter-spacing: -0.02em`) across `h1`–`h4`.

## 3. Color Tokens & Surface Rules

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--navy` | `#183F6F` | `#0B1D36` | Tier 1 corporate header & light active indicator |
| `--amber` | `#F59E0B` | `#F59E0B` | `2px` top control accent & simulation indicator |
| `--accent` | `#1D4ED8` | `#60A5FA` | Primary action, links, active dark indicator |
| `--bg` | `#F6F8FB` | `#080F1C` | Page canvas |
| `--surface` | `#FFFFFF` | `#111C2E` | Tier 2 bar, table frames, drawers, modals |
| `--surface-muted` | `#EEF2F8` | `#16233A` | Header strips, chips, subtle hover fills |
| `--surface-elevated` | `#FFFFFF` | `#1A2942` | Elevated overlays / selected segments |
| `--text` | `#111827` | `#F1F5F9` | Primary foreground |
| `--text-muted` | `#4B5563` | `#94A3B8` | Secondary labels and editorial notes |
| `--border` | `#DCE3EE` | `#243856` | `1px` structural hairlines |

### Flat Hairline Discipline

- Global Ant Design `borderRadius: 6` (`4px` for small badges/pills/segments).
- Global `boxShadow: 'none'` on cards, buttons, and containers. Depth is communicated with `1px solid var(--border)` hairlines and subtle header band fills rather than drop shadows.
- Zero hover `translateY` bounce or shadow lifts; interactive rows and segments use flat tonal background shifts only.

## 4. Status Pills & Feedback Restraint

- Static workflow and ERP states use `src/components/common/StatusPill.tsx`: crisp `1px` semantic border, soft tinted background, `6px` circular dot, and `11px` medium label.
- Static confidentiality and simulation notices use `ConfidentialityBanner.tsx` rendered as a quiet `border-l-2` editorial strip (`12px` muted text), preserving exact required EN/ID disclaimers without visual noise.
- Ant Design `<Alert>` is reserved strictly for transient validation warnings (e.g., marking unpaid voucher paid without evidence) and post-action feedback (Mock SAP posting confirmation modal).

## 5. Domain & Confidentiality Constraints

- Expands `LPT` only as *Lembar Pengantar Transaksi*.
- Strict linear `1 LPT : 1 Voucher` invariant with zero invented rejection, retry, or reversal branches.
- All records, amounts, receipts, and SAP document IDs are client-side mock data in Redux Toolkit state.
