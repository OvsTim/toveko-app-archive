# Design: App improvements (UI)

## Context

Four small UI tweaks across channel item, review item, and channel info. No new dependencies, APIs, or data models. Implementation is style/layout only in existing components under `tovecoApp/src/`.

## Goals / Non-Goals

**Goals:**

- Define how to implement each of the four improvements in the codebase.
- Keep changes localized to styles and layout (no behavior changes).

**Non-Goals:**

- Changing navigation, state, or API contracts.
- Adding new components or dependencies.

## Decisions

1. **Channel item — name and description alignment**
   - Align the channel name to the avatar top (row `alignItems: 'flex-start'`). Position the description in an absolutely positioned band that has the same vertical extent as the avatar (same top offset as avatar, e.g. padding, and same height as avatar). Use `justifyContent: 'center'` in that band so the description block’s vertical midpoint aligns with the avatar’s vertical midpoint.

2. **Review item — font +2px except review time**
   - In the review item component (and its `.styles.ts`), increase `fontSize` by 2 for all text styles except the one used for the review time. Leave the review-time style unchanged.

3. **Channel info collapsed — empty view instead of avatar**
   - In the channel info component, when in collapsed state, render an empty `<View>` (same size as the avatar slot if needed for layout) instead of the avatar image/component. No placeholder asset; just an empty view to preserve spacing/layout.

4. **Channel info — margin between name and participants**
   - Set the vertical (or relevant) margin between the channel name and the participants counter to `2`. Apply in the channel info styles (e.g. `marginTop: 2` or `gap: 2` depending on layout).

## Risks / Trade-offs

- **Risk:** Layout or font changes might look off on one platform (iOS vs Android).  
  **Mitigation:** Verify on both after changes.

- **Trade-off:** Empty view in collapsed channel info leaves the slot visually blank.  
  **Acceptable:** Per proposal, empty view is the desired outcome.
