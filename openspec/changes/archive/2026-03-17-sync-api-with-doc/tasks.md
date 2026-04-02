# Tasks: Sync API with docs/API.md (Reports only)

## 1. Reports API (standard XLSX download)

- [x] 1.1 Add src/api/reports.ts with function reportStandardXlsx(): GET /reports/standard/xlsx using apiClient, responseType: 'arraybuffer'; return Promise<ArrayBuffer> (or Blob if preferred for React Native)
- [x] 1.2 Export reportStandardXlsx from src/api/index.ts
- [x] 1.3 Do not add a Zod schema for the response (binary); document in JSDoc that response is XLSX binary

## 2. OpenSpec and docs

- [x] 2.1 Ensure this change's spec (api-reports) is committed and references docs/API.md
