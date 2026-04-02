# Design: Add Reports API request

## Context

- **Source of truth:** docs/API.md section 6 — Reports. GET /api/v1/app/reports/standard/xlsx; headers Authorization (Bearer) and X-Account-Id; response is binary XLSX. Report is for the account that requests it; period is full previous month.
- **Current state:** No reports endpoint in src/api.
- **Constraint:** Request/response contract SHALL match docs/API.md. Use the global API client so auth and X-Account-Id are applied automatically.

## Goals / Non-Goals

**Goals:**

- One new API function: download standard report XLSX. Spec in OpenSpec (api-reports); implementation in src/api/reports.ts.

**Non-Goals:**

- Changing backend; changing device save or client base URL; adding UI for reports beyond wiring the API.

## Decisions

### 1. Reports endpoint

- **Choice:** Add api-reports capability. Single function: download standard report XLSX — GET /reports/standard/xlsx using the global apiClient (Authorization and X-Account-Id from store). Request with responseType: 'arraybuffer'. Return Promise<ArrayBuffer> (or Blob if preferred for React Native). No Zod schema for response; JSDoc that response is XLSX binary.
- **Rationale:** Matches docs/API.md section 6; same client and interceptors as rest of API layer.

### 2. Spec for this change

- **Choice:** One spec under this change: api-reports, describing the endpoint and that the response is binary.
- **Rationale:** OpenSpec-first; single scope for this change.

## Risks / Trade-offs

- **Reports binary:** No schema validation on response; caller must handle arraybuffer/blob. Mitigation: document in spec and JSDoc.

## Migration Plan

- Add OpenSpec artifacts (proposal, design, api-reports spec, tasks).
- Implement: src/api/reports.ts and export from index. No changes to other API modules.
