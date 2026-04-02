## Context

The `Avatar` component renders initials using a `Text` element with horizontal centering (`textAlign: 'center'`) and relies on the surrounding container for vertical centering (`justifyContent: 'center'` + `alignItems: 'center'`). On Android, different devices/fonts can introduce extra internal font padding, which shifts the glyphs vertically.

The `ChannelCard` component already applies an Android-only workaround (`includeFontPadding: false` and `textAlignVertical: 'center'`) via `Avatar`'s `textStyle` prop, but other usages of `Avatar` (notably in channel header screens) don’t pass that override, which explains why only some screens show the issue.

## Goals / Non-Goals

**Goals:**

- Make avatar initials visually vertically centered on Android (specifically Samsung) for both supported header usages:
  - `ChannelDetailHeader` avatar (`size=36`)
  - `ChannelInfoHeader` avatar (`size=100`)

**Non-Goals:**

- No change to initials generation (`getAvatarLetters`).
- No change to avatar sizing, border radius logic, or background colors.
- No change to the `variant='reporting'` rendering (image-only).

## Decisions

- Apply the Android text centering workaround in `src/components/Avatar/Avatar.tsx` so all avatar initials usages benefit by default.
- Preserve caller overrides:
  - `textStyle` passed into `Avatar` remains the last style override so `ChannelCard` (and any future callers) can customize alignment rules if needed.

## Risks / Trade-offs

- If the workaround affects vertical placement on some Android devices, it could cause slight shifts relative to the current Pixel look. Mitigation: verify on both Samsung and Pixel before considering the change complete.

## Migration Plan

- Single UI style change; rollback is reverting the Android-specific `Text` centering overrides in `src/components/Avatar/Avatar.tsx`.

## Open Questions

- None.

