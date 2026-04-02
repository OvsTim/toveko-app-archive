## 1. Spec-to-code mapping

- [x] 1.1 Locate the refresh request implementation for `POST /api/v1/app/refresh` (service/client layer) and identify where headers are built for refresh vs normal requests
- [x] 1.2 Confirm how/where the access token and refresh key are stored and retrieved during the refresh flow

## 2. Core implementation

- [x] 2.1 Snapshot the current access token at refresh-flow start and pass it through to the refresh request builder as the “old access token”
- [x] 2.2 Update the refresh request to include `Authorization: Bearer <old access token>` when an access token exists at refresh start
- [x] 2.3 Ensure the refresh request still includes the existing refresh payload (JSON with `refreshKey`) unchanged

## 3. Concurrency and retry behavior

- [x] 3.1 Verify refresh remains single-flight (one refresh in progress shared by multiple failing requests) or implement single-flight if missing
- [x] 3.2 Verify the original request retry uses the NEW access token returned by refresh (no regression)

## 4. Verification

- [ ] 4.1 Re-run the failing refresh call with and without `Authorization` (curl) and confirm the header changes the response (expect 403 to be resolved if backend requires auth header)
- [ ] 4.2 In-app: trigger refresh via a 401 response and confirm refresh succeeds and the original request is retried successfully
- [ ] 4.3 In-app: trigger refresh via the 500 `{"cause":"parse failed","error":"unathorized"}` response (if reproducible) and confirm behavior matches the 401-triggered flow

