# AGENTS.md — Project 02: Financial Document & Payment Workflow

## Purpose
Blueprint and implementation rules for **Project 02 (`financial-payment-workflow`)**, a sanitized approval-to-payment workflow case study with a 100% client-side Redux Toolkit simulation (`workflowSlice.ts`).

## Non-Negotiable Rules
1. **Zero backend / zero database / zero live SAP calls.** All state transitions run client-side via Redux Toolkit with mock data and a Reset Mock Data control.
2. **Strict 1:1 LPT-to-Voucher rule.** Approving an LPT must generate **exactly one** linked Voucher — guard against duplicates in the reducer.
3. **Do NOT invent failure/rejection/retry branches.** Always include: *"Failure and edge-case handling details are omitted for confidentiality."*
4. **Sanitization.** Mentioning SAP as a technology name is allowed; never include SAP endpoints, client IDs, credentials, document numbers, transaction amounts, company names, or real payment evidence.
5. **LPT terminology.** Only expand **LPT** as *Lembar Pengantar Transaksi* (confirmed by Andika); never guess any other expansion.
6. **Hide unconfirmed badges.** Do not render status or contribution badges while `statusConfirmed` or `contributionConfirmed` are `false`.
7. **Simulation disclaimer.** Always label the demo: *"Interactive client-side simulation using mock data (Redux state, no database). Not production data."*
