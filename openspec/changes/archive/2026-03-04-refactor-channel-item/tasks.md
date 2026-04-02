## 1. Align shared channel item UI contract

- [x] 1.1 Locate the shared channel item/card component used by both channels list and channel search, and confirm both consumers use the same item entry point.
- [x] 1.2 Remove description/subtitle rendering and related props from the shared channel item API while preserving existing data mapping.
- [x] 1.3 Update channel name text styles/layout constraints to match the new single-row design and preserve one-line truncation behavior.
- [x] 1.4 Update unread badge layout/styling rules so badge visibility depends on unread count (`> 0` shows, otherwise hidden) with aligned counter text.

## 2. Apply avatar size-only updates in both surfaces

- [x] 2.1 Update avatar size tokens/styles for simple and multi variants according to the approved design dimensions.
- [x] 2.2 Keep avatar logic untouched by verifying no changes to avatar source selection, fallback initials logic, or avatar data mapping.
- [x] 2.3 Ensure updated avatar sizing is reflected in both channels list and channel search result rows through the shared component.

## 3. Validate behavior and prevent regressions

- [x] 3.1 Verify main channels list rows for: no description line, channel name truncation, unread badge show/hide behavior, and avatar size updates.
- [x] 3.2 Verify channel search result rows for the same behavior and visual parity with main channels list items.
- [x] 3.3 Add or update component/snapshot tests that cover list and search render states (with and without unread badge; simple and multi avatar-size variants).
- [x] 3.4 Run project lint/tests for modified files and resolve any issues introduced by this refactor.
