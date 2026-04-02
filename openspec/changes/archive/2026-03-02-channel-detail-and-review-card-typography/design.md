# Design: Channel detail and review card typography

## Context

The channel detail screen uses `ChannelDetailHeader` with a title style set to `typography.fontSize.md` (14px). Review cards use `ReviewCard.styles.ts` with several text styles that combine `fontFamily: typography.fontFamily.medium` and `fontWeight: typography.fontWeight.semibold`, which can render heavier than intended. The time row is absolutely positioned at bottom-right. Text content has no reserved space to the right, so it can overlap the time. This change adjusts only styles in two existing files; no new components or APIs.

## Goals / Non-Goals

**Goals:**

- Increase channel header title font size by 2px (14 → 16).
- Make all review card text render at medium weight (remove semibold).
- Ensure 8px horizontal space between the review card text content and the time by giving the text block marginRight = time width + 8px.

**Non-Goals:**

- Changing theme tokens or typography scale globally.
- Changing ReviewCard or ChannelDetailHeader component structure or props.
- Adding or changing tests (unless tasks include it).

## Decisions

**Channel header font size**

- Use `typography.fontSize.lg` (16) for the title instead of `typography.fontSize.md` (14), i.e. +2px. Alternative: hardcode `16`. Chosen: use `typography.fontSize.lg` for consistency with the theme.
- Line height: keep existing `lineHeight: 20` or use `typography.lineHeight.lg` (20) if we align to tokens. Chosen: keep current line height unless the theme already defines it for this size.

**Review card font weights**

- All text that currently uses `fontWeight: typography.fontWeight.semibold` (or bold) SHALL use medium only: `fontFamily: typography.fontFamily.medium` and either omit `fontWeight` or set `fontWeight: typography.fontWeight.medium` where needed for clarity. Styles to update: title, rating, sourceDateProvider, placeTitle, label. sourceDateText, place, value, reviewBody, time already use regular/default; leave them as-is except if they incorrectly use semibold.

**Review card content–time spacing**

- The time is in `timeRow` with `position: 'absolute'` at bottom-right. Variant: reserve space for the time by giving the text block (all review texts) a right margin equal to the time width plus 8px. Wrap the text content (top, info, reviewBody) in a container; measure the time width via `onLayout` on the time row; set that container’s `marginRight` to `timeWidth + 8` when the time is shown. So all texts share one right margin (time width + 8px) and never overlap the time.

## Risks / Trade-offs

- **Risk:** On some devices, medium vs semibold may be subtle. **Mitigation:** Use theme tokens; no further change unless design requests a different weight.
- **Trade-off:** Time width is measured at layout; marginRight updates after first layout. Acceptable for correct spacing.
