# CLAUDE.md — Project 02: Financial Document & Payment Workflow

Read `AGENTS.md` first before making any change in `02-financial-payment-workflow/`.

## Key Rules
- Enforce strict 1:1 LPT-to-Voucher integrity in `workflowSlice.ts`.
- Never invent rejection, revision, SAP failure, retry, or reversal branches.
- Always render the confidentiality note for omitted failure/edge-case handling.
- Keep all copy in structured data files under `src/data/`.

## Available Skills & Commands
- Skills: `.claude/skills/content-sanitization-guard/`, `.claude/skills/lpt-voucher-sap-workflow/`
- Commands: `/check`, `/sanitize`
