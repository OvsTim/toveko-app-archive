# Design: UI improvements batch

## Context

The app uses a single shared theme (`src/types/theme.ts`), Inter fonts (Regular, Medium, SemiBold, Bold) linked via asset manifests, and a screen–controller pattern. Avatar is a shared component with a root View that already uses `justifyContent: 'center'` and `alignItems: 'center'`; the inner Text does not set `textAlign`. Collapsed headers on Channel Info and Channel Detail use a title block with a subtitle (participants count) below it, with `marginTop: spacing.x` (4px) between name and subtitle. Modals (Profile logout, ReviewCardButtons confirm) use `width: '85%'`. Auth controller currently sets both `emailError` and `passwordError` (and both input states to error) on login API failure.

## Goals / Non-Goals

**Goals:**

- Implement the six improvements from the proposal with minimal, localized changes.
- Keep behavior and APIs unchanged except for displayed labels and error placement.
- Use existing theme and component boundaries; no new global systems.

**Non-Goals:**

- Changing auth API contract or adding new validation rules.
- Redesigning modal layout beyond width.
- Introducing a shared “modal layout” component (only style value changes).
- Changing typography scale or adding new font files beyond fixing medium weight usage.

## Decisions

### 1. Participants: login as title

- **Choice:** In `AccountItem`, pass `item.login` (with fallback to `item.email` if login is empty) as the row title to `ChannelInfoRow`.
- **Rationale:** API already returns `login`; no schema change. Fallback avoids empty title if a future API sends blank login.
- **Alternative:** Use only `login` and show a placeholder like “—” when empty; rejected to avoid blank-looking rows.

### 2. Auth error only under password

- **Choice:** In `useAuthController`, on login mutation `onError`, set only `setPasswordError(msg)` and `setPasswordInputState('error')`. Do not set `emailError` or `emailInputState('error')`.
- **Rationale:** Single place for the user to see “wrong credentials”; avoids duplicate red text and keeps email field visually neutral.
- **Alternative:** Show error in a toast or banner; rejected per proposal (error under password only).

### 3. Avatar text alignment

- **Choice:** In `Avatar`, add `textAlign: 'center'` to the Text style so the text is explicitly centered horizontally. Keep root View as `justifyContent: 'center'` and `alignItems: 'center'`. If vertical centering still looks off on a platform, set the Text’s `lineHeight` equal to the container height (or to `size`) so the single line is vertically centered.
- **Rationale:** View centering already handles layout; `textAlign: 'center'` fixes any horizontal drift. Equal lineHeight to container height is a common fix for single-line vertical optical center in RN.
- **Alternative:** Wrap Text in another View with flex centering; only if the above is insufficient.

### 4. Collapsed header spacing

- **Choice:** Reduce the gap between channel name and participants count by changing the subtitle’s top margin from `spacing.x` (4px) to a smaller value (e.g. `2`) in both:
  - `ChannelInfoHeader.styles.ts` → `collapsedSubtitle.marginTop`
  - `ChannelDetailHeader.styles.ts` → `subtitle.marginTop`
- **Rationale:** Same pattern on both screens; no new tokens. Exact value (2px or 0) can be tuned in implementation.
- **Alternative:** Introduce a spacing token like `collapsedHeaderGap`; rejected as overkill for two usages.

### 5. Medium font rendering

- **Choice:** Ensure medium weight is rendered via the Inter-Medium asset. In React Native, `fontWeight: '500'` with `fontFamily: 'Inter'` does not always map to Inter-Medium on both platforms. Add an explicit medium family in theme (e.g. `typography.fontFamily.medium: 'Inter-Medium'`) and use it where medium is required for critical UI (e.g. headers, labels). Prefer updating `Text` variant styles and key header/button styles to use the medium family when variant is “label” or “title” or when the style explicitly uses `fontWeight.medium`.
- **Rationale:** Inter-Medium.ttf is already linked; explicit family name is the reliable way to get 500 on iOS/Android.
- **Alternative:** Rely only on fontWeight and system font fallback; rejected because that’s the current state and it doesn’t show as medium. Second alternative: load a variable font; rejected to avoid build and compatibility changes.

### 6. Modal width

- **Choice:** Change modal card width from `85%` to `90%` in both `ProfileScreen.styles.ts` and `ReviewCardButtons.styles.ts` (no shared constant unless we later refactor).
- **Rationale:** Same visual outcome, minimal change. Centralizing in theme could be a follow-up.
- **Alternative:** Add a theme token `layout.modalWidthPercent`; optional later refactor, not required for this change.

## Risks / Trade-offs

- **[Risk] Inter-Medium naming differs by platform** → Use the exact PostScript or family name that works on both iOS and Android (often `Inter-Medium`); verify in both simulators.
- **[Risk] Avatar vertical centering differs by font/size** → If `lineHeight === size` looks clipped, use `lineHeight = fontSize` and ensure the root View has no padding so flex centering is correct.
- **[Trade-off] No shared modal width token** → Slight duplication (two files); acceptable for this batch; can be refactored later.

## Migration Plan

- No data or API migration. Deploy as a single release.
- Rollback: revert the change set; no feature flags.

## Open Questions

- Exact pixel value for collapsed header name–subtitle gap (2 vs 0) to be confirmed during implementation.
- Whether any other screens use modals that also need the 90% width (design assumes only Profile and ReviewCardButtons).
