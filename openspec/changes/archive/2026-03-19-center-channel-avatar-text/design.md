## Context

Channel avatars are rendered in multiple channel list surfaces, and each surface can apply slightly different text style defaults. On Android, the default font top/bottom padding can shift baseline alignment, so initials appear off-center even when `textAlign` is set. The change must make avatar label centering consistent across iOS and Android without altering avatar size, colors, or channel list behavior.

## Goals / Non-Goals

**Goals:**
- Ensure avatar initials are visually centered in all channel list surfaces.
- Normalize Android and iOS rendering behavior so centering does not drift by screen.
- Reuse a shared style rule or token to reduce future regressions.
- Keep the change UI-only and low risk.

**Non-Goals:**
- Redesign avatar sizes, shapes, colors, or typography system-wide.
- Change channel sorting, filtering, loading, or navigation behavior.
- Introduce new dependencies or platform-specific libraries.

## Decisions

1. **Use one shared avatar label text style source**
   - Decision: Define and consume a shared text style for channel avatar initials instead of screen-local overrides.
   - Rationale: A single source of truth prevents style drift and makes future updates safe.
   - Alternative considered: Keep per-screen styles and patch each manually. Rejected because it is error-prone and likely to regress.

2. **Apply Android font padding control where avatar text is rendered**
   - Decision: Use Android-safe text adjustments (`includeFontPadding: false`) on avatar label text style where needed.
   - Rationale: This addresses known vertical misalignment caused by Android font metrics.
   - Alternative considered: Tune only `lineHeight` values. Rejected as insufficient across devices/fonts without disabling extra padding.

3. **Centering relies on typography + container alignment**
   - Decision: Keep both text-level (`textAlign`, stable line-height) and container-level alignment (`alignItems`, `justifyContent`) correct.
   - Rationale: Visual centering requires both dimensions to be consistent; changing only one can still produce drift.
   - Alternative considered: Rely only on container centering. Rejected because baseline padding can still misplace glyphs inside the line box.

4. **Touch only channel-list avatar surfaces in this change**
   - Decision: Scope updates to channel list surfaces defined in proposal.
   - Rationale: Keeps blast radius small and aligned with requested capability.
   - Alternative considered: Update all avatar usages app-wide now. Rejected as larger scope and not required for this change.

## Risks / Trade-offs

- **[Risk] Different fonts/device rendering still produce subtle offsets** -> **Mitigation:** verify on iOS and Android with existing default fonts and common channel names (1-3 initials).
- **[Risk] Shared style update can affect screens not in intended scope** -> **Mitigation:** keep scope to channel-list surfaces and validate each touched screen visually.
- **[Risk] Tight line-height values can clip glyphs in edge cases** -> **Mitigation:** choose safe fontSize/lineHeight pairing and verify initials with ascenders/descenders.

## Migration Plan

1. Add or update shared avatar label text style for channel list usage.
2. Replace local avatar text style overrides in channel list surfaces with shared style.
3. Add Android `includeFontPadding: false` in the avatar label style where required.
4. Validate visually on iOS and Android emulators/devices.
5. Rollback strategy: revert style changes in touched channel list files if regressions appear.

## Open Questions

- Do any non-channel-list avatar surfaces need the same centering rule in a follow-up change?
- Should this shared avatar label style be promoted to a broader design token after validation?
