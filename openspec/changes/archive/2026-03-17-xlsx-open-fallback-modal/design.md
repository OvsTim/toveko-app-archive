## Context

The Channels screen opens the standard XLSX report via `viewDocument()` from `@react-native-documents/viewer` after downloading and writing the file to cache. Today, `openReportingChannel` in `useChannelsController` catches errors in a generic `catch` and only logs them; the user gets no feedback when the OS has no app that can open the file. The screen already uses a presentational pattern (controller owns state, screen renders modals from controller flags like `reportLoading`).

## Goals / Non-Goals

**Goals:**
- When the document viewer fails to open the file (e.g. no handler app), show a modal with the message «На вашем устройстве отсутствует приложение для открытия данного файла» and an «ОК» button that dismisses it.
- Keep logic in the controller and UI in the screen; no new dependencies.
- Reuse the same modal style/pattern as existing modals (e.g. Profile logout, DeleteAccount confirm).

**Non-Goals:**
- Distinguishing “no app” from other viewer errors in the UI; we treat any failure of `viewDocument` after a successful download as “could not open” and show the same message.
- Suggesting or linking to an app to install; only inform the user.

## Decisions

1. **Trigger on any `viewDocument` error**  
   After a successful report fetch and file write, if `viewDocument()` throws or rejects, we show the fallback modal. We do not rely on a specific error code from the library; “no app installed” and other open failures are surfaced the same way. If the library later exposes a distinct “no handler” result, we can narrow the condition without changing the UI.

2. **Controller state for modal visibility**  
   Add a boolean in the controller (e.g. `noViewerAppModalVisible`) and a closer (e.g. `hideNoViewerAppModal`). Set the boolean to `true` in the `catch` of `openReportingChannel` after clearing the loading state; the screen shows the modal when true and calls the closer on «ОК» and `onRequestClose`.

3. **Separate modal from loading overlay**  
   Keep the existing loading modal as-is. Add a second modal for the “no app” message with text + «ОК» button. Only one is visible at a time (loading then either success or fallback modal).

4. **Copy and styling**  
   Message text: «На вашем устройстве отсутствует приложение для открытия данного файла». Button label: «ОК». Reuse existing modal styling (backdrop + centered card) from Channels/Profile/DeleteAccount so the fallback looks consistent.

## Risks / Trade-offs

- **Any viewer error shows the same message** → User might see this text even for transient or permission-related failures. Mitigation: message is generic (“no app to open this file”); acceptable for v1. We can refine by error type later if the library supports it.
- **Double-tap while loading** → Already guarded by `reportLoading`; no change.
