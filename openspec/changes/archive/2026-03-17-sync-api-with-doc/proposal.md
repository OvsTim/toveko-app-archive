# Proposal: Add Reports API request (docs/API.md section 6)

## Why

The API documentation (docs/API.md) has been updated with section 6 — Reports. The app needs a typed request for the standard report download endpoint so screens can call it through the existing API layer.

## What Changes

- **Reports:** docs/API.md section 6 defines GET /reports/standard/xlsx: returns a binary XLSX file. Add an OpenSpec spec for this endpoint and implement the request in the API layer (src/api/reports.ts). The request SHALL use the global API client (Authorization and X-Account-Id). Response is binary; no JSON schema.

**Non-goals:** Changing device save, client base URL, or other endpoints; adding UI for reports beyond what is needed to call the new API.

## Capabilities

### New Capabilities

- **api-reports (spec):** Standard report download endpoint GET /reports/standard/xlsx with required headers (Authorization, X-Account-Id); response is binary XLSX.

## Impact

- **OpenSpec:** Change `sync-api-with-doc` with proposal, design, spec api-reports, and tasks.
- **Code:** New src/api/reports.ts with reportStandardXlsx(); export from src/api/index.ts.
- **Consumption:** Report download available to screens that need it.
