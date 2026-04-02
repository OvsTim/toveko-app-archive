## 1. Navigation and routing

- [x] 1.1 Add `ReportsChannelDetail` screen route to navigation types and navigator(s)
- [x] 1.2 Update “open reporting channel” behavior to navigate to `ReportsChannelDetail` instead of calling report download/upload on channel press (align with delta spec for `reports-channel-view-xlsx`)
- [x] 1.3 Wire channel open entrypoints (channel list tap, push routing if applicable) to use the new route for reporting channels

## 2. Reports channel detail screen scaffold

- [x] 2.1 Create `src/screens/ReportsChannelDetail/ReportsChannelDetailScreen.tsx` (presentational) and `src/screens/ReportsChannelDetail/useReportsChannelDetailController.ts` (state/side effects)
- [x] 2.2 Implement header UI per Figma header node (back button, title “Отчёт”, subtitle participants, avatar styling)
- [x] 2.3 Implement report card UI per Figma (file row + primary “Скачать” action + share affordance if present in design)

## 3. Report upload + loader state + download

- [x] 3.1 Reuse existing “upload report / get report file” request from the current reporting channel flow and expose it to the controller
- [x] 3.2 Add per-report in-flight state keyed by report identifier; swap the card icon to a loader while in-flight; disable actions for that report
- [x] 3.3 On “Скачать” success, proceed with the existing XLSX open/viewer flow using the produced file reference
- [x] 3.4 Handle errors for download/upload actions (remove loader, re-enable actions, surface error via existing pattern)

## 4. Share single file

- [x] 4.1 Add `react-native-share` dependency (if not already present) and platform setup (iOS pods / Android config as required)
- [x] 4.2 Implement “Share” action: upload report, then open platform share sheet for the already-produced file URI/path as a single file
- [x] 4.3 Handle share errors/cancel (do not crash; remove loader; keep screen usable)

## 5. Verification

- [ ] 5.1 Manual verify: opening a reporting channel navigates to Reports channel detail and does not auto-download/upload
- [ ] 5.2 Manual verify: press “Скачать” shows in-card loader, disables actions, then opens the XLSX viewer on success
- [ ] 5.3 Manual verify: press “Share” uploads then opens the system share sheet with one file

