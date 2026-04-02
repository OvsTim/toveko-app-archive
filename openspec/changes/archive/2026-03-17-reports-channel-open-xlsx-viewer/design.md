# Design: Reports channel — open XLSX in document viewer

## Context

- **Current behavior:** In `ChannelsScreen`, when the user presses a channel with `variant === 'reporting'`, the app calls `c.openChannel(item.id)` and navigates to `ChannelInfo`. The report is never requested or shown.
- **Existing API:** `reportStandardXlsx()` in `src/api/reports.ts` already performs GET `/reports/standard/xlsx` and returns an `ArrayBuffer`. Auth and `X-Account-Id` are applied by the API client.
- **Constraint:** `@react-native-documents/viewer` expects a file URI (`file://...`) and MIME type to open a document. We have no file-system API in the project yet for writing binary data to disk.
- **Screen–controller pattern:** Per AGENTS.md, screens are presentational; state and side effects live in a controller hook (e.g. `useChannelsController`). Report-download and viewer logic should live in the controller or a dedicated helper/hook used by it.

## Goals / Non-Goals

**Goals:**

- On press of a reporting channel: call report API, write XLSX to a temp file, open it with the native document viewer; show loading while in progress. On failure: no UI, only `console.error`.
- Keep non-reporting channel behavior unchanged (navigate to ChannelDetail or ChannelInfo).
- Use `@react-native-documents/viewer` for viewing; rely on OS (QuickLook / Android Intent) to display the file.

**Non-Goals:**

- In-app XLSX parsing or custom spreadsheet UI.
- Changing ChannelInfo screen or report API contract.
- Caching or reusing the report file across sessions (temp file is sufficient).

## Decisions

### 1. Where to implement the flow (controller vs. screen)

- **Decision:** Implement the “download report and open in viewer” flow in the channels controller (or a small hook/service it calls). The screen only invokes a callback such as `openReportingChannel()` when a reporting channel is pressed.
- **Rationale:** Aligns with the screen–controller pattern: controller owns state (e.g. `reportLoading`, `reportError`) and side effects (API call, file write, viewer). Screen stays presentational.
- **Alternative:** Put logic in the screen with a local hook (e.g. `useReportViewer`). Rejected to keep the main flow in the existing controller and avoid scattering channel-opening logic.

### 2. Writing ArrayBuffer to a temp file

- **Decision:** Use [@dr.pogodin/react-native-fs](https://www.npmjs.com/package/@dr.pogodin/react-native-fs) to write the XLSX `ArrayBuffer` to a file in the app cache directory (`CachesDirectoryPath`), then pass the resulting `file://` URI to the viewer. Convert `ArrayBuffer` to base64 and call `writeFile(path, base64Content, 'base64')`.
- **Rationale:** React Native does not expose a built-in way to write binary data to disk. The viewer requires a file URI. This library provides cache dir paths and base64 write support. Cache dir is appropriate for temporary report files and can be cleared by the OS.
- **Alternative:** Use a blob URL if the viewer supported it — the viewer API expects a file URI, so we must write to disk.
- **Implementation note:** Path: `{CachesDirectoryPath}/standard_report_{timestamp}.xlsx` to avoid collisions.

### 3. Loading and error UX

- **Decision:** Controller exposes `reportLoading` only. Screen shows a loading overlay when `reportLoading` is true. On any error (report request, file write, or viewer): do nothing in the UI; log with `console.error` only and clear loading state.
- **Rationale:** Keeps UX simple; errors are logged for debugging without surfacing to the user.
- **Alternative:** Toast or inline error message — explicitly out of scope for this implementation.

### 4. Branching in the Channels screen

- **Decision:** In `handleOpenChannel`, when `item.variant === 'reporting'`, call a new controller method (e.g. `openReportingChannel()` or `openChannel` with behavior that the controller branches on variant) instead of navigating to ChannelInfo. For non-reporting items, keep current navigation.
- **Rationale:** Single place to decide “reporting vs non-reporting”; spec requires no call to report API or viewer for non-reporting channels.
- **Implementation note:** Either pass variant into `openChannel(id, variant)` or add `openReportingChannel()` and call it only for reporting items in the screen. The latter keeps the contract explicit.

### 5. Document viewer API usage

- **Decision:** Use `viewDocument({ uri: fileUri, mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })` from `@react-native-documents/viewer` after writing the file. On viewer failure: `console.error` only, no UI.
- **Rationale:** Matches the library’s public API and ensures the OS picks the right viewer for XLSX.
- **Alternative:** Let the library infer type from extension — specifying MIME type is more reliable across devices.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| No file-system dependency today; adding one increases surface area | Use @dr.pogodin/react-native-fs only for this flow and cache-dir writes. |
| Viewer or file URI not supported on some OS versions | Follow library docs and test on minimum supported iOS/Android; document any known device limits. |
| Large report file or slow network | Show loading state; consider timeout on the report request (can be added in API layer later). |
| User taps reporting channel again while first request is in progress | Debounce or ignore second tap while `reportLoading` is true to avoid duplicate requests and overlapping UI. |
| Temp file not cleaned up | Cache dir is typically cleared by the OS; optional cleanup on app exit or after viewer closes can be added later. |

## Migration Plan

- Add dependencies: `@react-native-documents/viewer` and `@dr.pogodin/react-native-fs`. Run pod install / Gradle sync as per library docs.
- Implement in feature branch: controller + screen changes, then manual QA on iOS and Android (report download, viewer opens, loading state).
- No backend or API change; no data migration. Rollback is revert of the client change; no persisted state to migrate.

## Open Questions

- None. File library: @dr.pogodin/react-native-fs. Errors: console.error only, no user-facing message.
