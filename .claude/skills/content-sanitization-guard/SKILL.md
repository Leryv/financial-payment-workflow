---
name: content-sanitization-guard
description: >-
  Use this skill when auditing Project 02 copy, diagrams, mock data, or Redux
  states for SAP confidentiality, LPT terminology, omitted failure branches, and
  banned hype words.
---

# Content Sanitization Guard (Project 02)

## Steps

1. **SAP & enterprise confidentiality**
   - Confirm no SAP URLs, endpoints, client numbers, module configs, credentials, API keys, DB table/column names, or company names appear.
   - Confirm no real document numbers, vendor names, or financial transaction amounts appear.
2. **Terminology & flow honesty**
   - Confirm `LPT` is expanded only as *Lembar Pengantar Transaksi*.
   - Confirm zero invented rejection, revision, reversal, or SAP failure/retry branches exist.
   - Confirm the note *"Failure and edge-case handling details are omitted for confidentiality."* is rendered.
3. **Simulation & badge checks**
   - Confirm the Redux simulation disclaimer is visible.
   - Confirm unconfirmed status/contribution badges are hidden.
   - Confirm zero banned hype words or `TODO_` strings appear in `src/data/` or `dist/`.
