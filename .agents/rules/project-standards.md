---
trigger: always_on
---

# Project 02 Standards — Financial Document & Payment Workflow

- Build as a 100% client-side Redux Toolkit simulation for Vercel static deployment (zero backend, zero real SAP calls).
- Enforce the exact 1:1 LPT (`Lembar Pengantar Transaksi`) to Voucher rule inside `workflowSlice.ts`.
- Never invent rejection, revision, retry, or SAP error-handling branches; state explicitly: *"Failure and edge-case handling details are omitted for confidentiality."*
- Exclude SAP endpoints, client IDs, credentials, DB schemas, real document numbers, monetary amounts, and company names.
- Suppress unconfirmed status/contribution badges until confirmed.
- Wrap Swimlane and Entity/State SVG diagrams in `<figure>` with `<figcaption>` and screen-reader step lists.
