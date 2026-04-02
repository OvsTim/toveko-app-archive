## Context

We have a reporting channel type where a report file can be produced via an “upload report” request. Today that flow is coupled to the channel list / entry flow, which makes it awkward to surface per-report actions (download/share) and their loading state.

Figma provides a dedicated “Channel / Reports” screen and a header consistent with other channel detail screens (avatar differs), plus a report card with a single file row and a primary “Скачать” action.

## Goals / Non-Goals

**Goals:**
- Add a dedicated Reports channel detail screen that is used when the user opens a reports channel.
- Provide two user actions for a report:
  - **Download (Скачать)**: start report upload, show loader inside the card while in-flight, then hand off to the existing “download XLSX” behavior.
  - **Share**: start report upload, show loader inside the card while in-flight, then open the platform share sheet for the already-produced file URI/path.
- Keep the screen presentational and move side effects/state into a controller hook (screen–controller pattern).

**Non-Goals:**
- Reworking backend APIs or changing the report generation contract.
- Building a report history timeline beyond what the API already returns.
- Implementing a custom share UI; we rely on the platform share sheet.

## Decisions

### Route reports channels to a separate screen

- **Decision**: opening a channel with the “reports” type navigates to `ReportsChannelDetail` instead of triggering report upload immediately.
- **Why**: separates navigation from “generate file” side effects; makes per-report actions explicit; aligns with Figma.
- **Alternative**: keep the current flow and show a modal/bottom sheet from the channel list. Rejected because it still mixes navigation and file generation, and doesn’t scale to multiple reports.

### Screen–controller split and per-report loading state

- **Decision**: implement `ReportsChannelDetailScreen.tsx` as presentational and `useReportsChannelDetailController.ts` to own:
  - fetching/deriving the list of available reports (existing source),
  - per-report in-flight state keyed by report identifier,
  - action handlers for Download and Share.
- **Why**: we need a stable place to coordinate request lifecycle + UI state (icon→loader swap).
- **Alternative**: keep state in the screen component. Rejected (violates required pattern).

### Reuse existing report upload request; treat its output as the share target

- **Decision**: both Download and Share start by calling the existing “upload report” request and treat its successful output as the produced file reference.
  - Download then uses the existing XLSX download handling.
  - Share passes the produced file `uri/path` into a share sheet integration.
- **Why**: avoids duplicating network contracts and respects the requirement “we already upload it, we should be able to share”.
- **Alternative**: download a remote URL before sharing. Rejected unless the API only returns remote URLs and no local file path; in that case we still keep the design centered around “share the produced file reference” and the implementation adapts the transport (e.g., download-to-file if required by platform).

### Share integration via `react-native-share`

- **Decision**: use `react-native-share` to open the platform share sheet with a single file (`Share.open({ url: fileUri, type, filename? })`).
- **Why**: consistent cross-platform behavior for file sharing and aligns with existing app patterns for native integrations.
- **Alternative**: use `Share` from React Native core. Rejected if it can’t reliably share arbitrary files across platforms for our formats/URIs.

### Concurrency, retries, and UX rules

- **Decision**:
  - While a report action is in-flight, disable both actions for that report and show the loader in the card icon slot.
  - If another report is tapped, allow parallel requests only if the current backend/client supports it; otherwise serialize and surface a lightweight feedback (exact UX handled in UI implementation).
  - On error, remove loader and show the existing error surface pattern (toast/banner/etc. used in app).
- **Why**: prevents duplicate uploads and provides predictable UI state.

## Risks / Trade-offs

- **[Upload response doesn’t include a shareable file URI] → Mitigation**: standardize the controller return type as `{ fileUri, mimeType, filename }` and adapt the mapping in one place; if only remote URLs exist, add a download-to-local step inside the Share handler.
- **[Android URI handling differs (`file://` vs `content://`)] → Mitigation**: centralize share payload creation in a helper and add platform-specific handling as needed.
- **[Multiple taps cause duplicate requests] → Mitigation**: per-report in-flight guard in controller; buttons disabled while loading.

