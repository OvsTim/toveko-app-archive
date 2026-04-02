# Spec: API Reports (standard report download)

## ADDED Requirements

### Requirement: Standard report XLSX download endpoint

Per docs/API.md section 6, the system SHALL expose a function that sends GET /reports/standard/xlsx. The request SHALL use the global API client (Authorization and X-Account-Id from the store). The response SHALL be the raw binary body (XLSX file). The function SHALL accept no body parameters; accountID is taken from the X-Account-Id header. Success SHALL be indicated by HTTP 200 with Content-Type application/vnd.openxmlformats-officedocument.spreadsheetml.sheet (or equivalent). The function SHALL return the binary data (e.g. ArrayBuffer or Blob) and MAY return the filename from Content-Disposition if present.

#### Scenario: Download standard report

- **WHEN** a caller invokes the standard report download function
- **THEN** the system SHALL send GET /reports/standard/xlsx with Authorization and X-Account-Id headers and SHALL return the binary response body

#### Scenario: Reports use global client

- **WHEN** the report download function is called
- **THEN** the request SHALL go through the global API client and SHALL receive the same interceptors (auth, refresh on 401)

### Requirement: No JSON response schema for reports

The reports endpoint returns a binary file, not JSON. The API layer SHALL NOT define a Zod schema for the response body; it SHALL return the binary data as-is for the caller to handle (e.g. save to file or present download).
