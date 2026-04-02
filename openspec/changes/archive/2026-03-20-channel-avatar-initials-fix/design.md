## Context

`getAvatarLetters` in `src/utils/avatarLetters.ts` is the single utility that turns a channel name into a 2-letter avatar label. It splits on whitespace/periods and takes the first character of the first two resulting segments. Segments that are purely punctuation/symbols (e.g. `-`, `—`, `•`, `|`, `(`) pass through that filter unchanged, causing symbol characters to appear in avatars.

## Goals / Non-Goals

**Goals:**
- Initials always consist of Unicode letter characters only.
- "Товеко - генератор отзывов" → "ТГ" (skip "-", pick first letter of next word).
- No changes to call sites; fix is entirely inside `getAvatarLetters`.

**Non-Goals:**
- Emoji handling (out of scope; fallback to existing behaviour is acceptable).
- Changing the 2-character maximum or single-word fallback logic.

## Decisions

**Filter segments to letter-bearing ones before picking initials.**

After splitting the name, filter segments to only those that contain at least one Unicode letter (`/\p{L}/u`). Then apply the existing logic: ≥2 letter-segments → first char of each; otherwise first two chars of the full trimmed name.

Alternatives considered:
- Strip non-letter chars from each segment's first character: more complex, could yield empty strings mid-logic.
- Replace non-letter segments with empty string before split: messier, same outcome.
- Using `\p{L}` (Unicode letter property) ensures correct behaviour for Cyrillic, Latin, and other scripts already used in channel names.

## Risks / Trade-offs

- `\p{L}` requires the `u` flag on the RegExp — supported in all modern JS environments targeted by this app (iOS ≥ 13, Android ≥ 6). No polyfill needed.
- If every segment is symbolic (e.g. name is "- - -"), letter-segments array is empty → falls through to the single-word path → takes first two chars of the trimmed name, which may still be symbols. Acceptable edge case; shows "- -" rather than "??", consistent with current fallback.
