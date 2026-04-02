# Tasks: Human-Style Comments and Rules

## Implementation tasks

- [x] **Apply human-style comments to existing codebase** (one-time pass)  
  - Updated comments in: App.tsx, theme.ts, ChannelSearchScreen.tsx, ChannelSearchHeader.tsx, useChannelsController.ts, channelList.ts, Text.styles.ts, avatarLetters.ts, authStore.ts, icons/index.ts, App.test.tsx. Removed or shortened: boilerplate headers, restating-the-code lines, bullet lists, formal phrasing; kept terse, why-focused or Figma refs where useful.

- [ ] **Add "Human-style comments and documentation" to AGENTS.md** (~15 min)  
  - Add a new subsection (e.g. after "0. Specs and Changes" or in a logical place) that:
    - Names the section (e.g. "Human-style comments and documentation").
    - States that comments and docs should avoid AI-signaling patterns: no "Note:", "Important:", "Best practice:", etc.; no comments that restate the code; no mandatory exhaustive JSDoc for trivial code; no bullet lists in comments for simple points; no overly formal phrasing ("This function is responsible for...", "It should be noted that...").
    - States the preferred style: terse, why-focused comments; omit comments when code is clear; JSDoc only where it adds value (public API, non-obvious behavior).
    - References the full spec: `openspec/changes/human-style-comments-and-rules/` (or archive path after archiving).
  - Spec: human-style-comments-and-rules (Requirement: Rules documented in project documentation).

- [ ] **Optional: Add or update .cursor/rules for comment style** (~10 min)  
  - If the project uses .cursor/rules, add a short rule or reference that instructs AI to follow the human-style comment rules (avoid AI-signaling patterns, prefer terse why-focused comments). Can point to AGENTS.md or the OpenSpec change.
  - Design: §2 "Where to add project rules."

## Verification

- One-time pass: existing comments were updated to match the human-style spec.
- AGENTS.md contains the new subsection and reference to the change.
- Future comment additions (manual or AI-assisted) can be reviewed against the spec.
