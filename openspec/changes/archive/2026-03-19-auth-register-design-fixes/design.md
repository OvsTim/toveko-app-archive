## Context

The Auth and Register screens currently show small but noticeable UI inconsistencies in form fields (error spacing, label/value alignment, icon sizing) plus unstable masking behavior when typing password characters after the first symbol (Auth screen only; Register does not use a password field). These are user-facing entry points and need predictable, polished behavior across iOS and Android without changing auth business logic or API contracts.

The change is expected to touch screen-level form composition and shared input primitives used by those screens. The codebase already separates presentational screen structure and controller logic, so this work should remain in UI components and text-input behavior handling rather than controller state flow.

## Goals / Non-Goals

**Goals:**
- Make auth input error spacing visually balanced by matching top spacing to bottom spacing.
- Remove unintended horizontal offset so input caption and value align consistently.
- Increase password eye icon size by exactly 4px on the Auth screen while preserving existing tap behavior.
- Keep Auth password masking on platform default secure input behavior without custom reveal timers.
- Remove unintended newline between `Укажите` and `название` in Register screen text (string is inline in the Register screen, not from localization).

**Non-Goals:**
- No changes to authentication request/response flows, validation rules, or backend APIs.
- No typography redesign beyond targeted spacing/alignment and icon size updates.
- No dependency additions for animation/masking libraries.

## Decisions

1. **Unify form spacing/alignment in shared input styling tokens rather than patching each screen separately.**  
   - **Why:** Auth and Register should stay consistent and avoid future drift.  
   - **Alternative considered:** Local style overrides in each screen.  
   - **Why not:** Faster short-term, but duplicates rules and risks regressions when inputs are reused elsewhere.

2. **Fix caption/value horizontal alignment by removing the extra leading inset at the value container/input level.**  
   - **Why:** The issue is an offset between two elements that should share the same left anchor.  
   - **Alternative considered:** Add compensating left margin to caption.  
   - **Why not:** Hides the underlying misalignment and can break with font or density differences.

3. **Increase eye icon visual size via icon-size prop/style update and keep the password action area reserved while typing.**  
   - **Why:** Requirement is visual +4px; keeping the icon area visible for empty/non-empty states avoids text layout shifts after the first typed symbol.  
   - **Alternative considered:** Scaling wrapper transform.  
   - **Why not:** Transform scaling can blur assets and produce inconsistent alignment across platforms.

4. **Use default secure input masking behavior for Auth password input.**  
   - **Why:** Custom reveal/remask timing introduced unstable visibility behavior and is not required.  
   - **Alternative considered:** Keep custom per-character timer logic.  
   - **Why not:** It increases complexity and causes visible state flicker during typing.

5. **Keep Auth field controllers isolated during typing (no cross-field state writes on each keystroke).**  
   - **Why:** Updating email field state while typing password can trigger avoidable re-renders and secure-text visual instability.  
   - **Alternative considered:** Keep cross-field normalization inside each setter.  
   - **Why not:** It adds render churn without improving validation correctness.

6. **Use Android-specific secure-input text style fallback for password rendering stability.**  
   - **Why:** Some Android secure input paths flicker with custom font rendering.  
   - **Alternative considered:** Keep identical text style across all platforms and fields.  
   - **Why not:** It preserves consistency but fails to address the platform-specific typing artifact.

7. **Handle Register text newline in the inline string.**  
   - **Why:** The `Укажите название` text is inline in the Register screen (not from a localization file). Remove any `\n` in that inline string so the phrase renders on one line.

## Risks / Trade-offs

- **[Shared input style update affects non-auth screens]** -> Scope style changes to auth/register variants or verify all consumers before merge.
- **[Platform differences in default secure input behavior]** -> Validate behavior on both iOS and Android with normal and fast typing.
- **[Icon size increase causes vertical misalignment in compact layouts]** -> Recheck icon container alignment and keep container centering rules explicit.
- **[Register copy fix]** -> Text is inline; edit the string in the Register screen only.

## Migration Plan

1. Implement UI-only updates in shared input components and auth/register screens.
2. Run lint/tests for touched files and manually verify both screens on iOS and Android simulators.
3. Validate typing behavior specifically for password field: default secure masking is stable and eye toggle still works.
4. Rollback plan: revert the scoped UI component/style changes if regressions are found; no data migration or backend rollback needed.

## Open Questions

- None. Resolved: Register text is inline (fix there); password field and eye icon exist only on Auth; spacing/icon sizes are set in the auth form components or shared input styles as needed.
