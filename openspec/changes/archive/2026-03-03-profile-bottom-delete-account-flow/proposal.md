## Why

The profile bottom section needs to match the new Figma flow and provide a clear path from profile actions to account deletion. We also need a safe, explicit confirmation step before deletion while keeping current backend behavior unchanged (manual logout only for now).

## What Changes

- Update the Profile screen bottom area to match design: account deletion entry, logout button, and helper text.
- Add navigation from Profile to a dedicated Delete Account screen.
- Add a confirmation modal before account deletion with "Yes/No" actions, matching the provided Figma dialog.
- Keep account deletion as a UI-only flow for this phase; final delete action does not call a deletion API yet.
- Keep logout behavior unchanged from the existing implementation.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `profile-screen-ui`: expand requirements to include the new bottom actions layout, navigation to delete-account screen, destructive confirmation modal, and explicit preservation of existing logout behavior.

## Impact

- Affected specs: `openspec/specs/profile-screen-ui/spec.md` (delta required).
- Affected app areas: profile-related screens/components, profile navigation routes, and logout wiring from profile actions.
- No new dependencies expected.
- No backend API contract changes in this phase.
