## Context

Unread badges in channel list rows currently use pill styling that works for most values, but single-digit counts can render with uneven width/height balance and appear non-circular. This affects visual consistency in a highly visible part of the app (`channel-list-item-ui`) across both the main channels list and channel search rows.

## Goals / Non-Goals

**Goals:**
- Make unread badges for `1-9` render as round badges with centered text.
- Keep two-digit and capped values (`99+`) readable and visually consistent with current behavior.
- Preserve the existing glow + badge stack and existing hide behavior for zero/missing unread counts.
- Apply the same behavior in both channels list and channel search list items.

**Non-Goals:**
- Changing unread count data flow or API contracts.
- Redesigning typography, colors, or glow effects beyond shape/size adjustments needed for round single-digit badges.
- Changing list row structure outside the unread badge area.

## Decisions

- Use size constraints rather than value-specific component variants.
  - Decision: enforce badge geometry with a minimum width equal to badge height and centered content.
  - Rationale: this keeps a single style path for all values and naturally yields circular shape for one-character counts while keeping pill behavior for multi-character counts.
  - Alternative considered: branching styles by count length (`1`, `2`, `3+` chars). Rejected because it adds conditional complexity and increases risk of drift between list surfaces.

- Keep the existing text formatting and cap logic.
  - Decision: continue using current display values (including `99+`) and only adjust layout constraints.
  - Rationale: the issue is geometric rendering, not value formatting behavior.
  - Alternative considered: changing label rules (for example adding spacing tweaks per value). Rejected as unnecessary for this fix.

- Validate behavior in both list surfaces and key value transitions.
  - Decision: include checks for `1`, `8`, `10`, and `99+` in channels list and channel search rows.
  - Rationale: these cases verify circular small badges and non-regressing pill behavior for larger values.
  - Alternative considered: only testing one-digit values. Rejected because regressions often appear at transition points between one and two digits.

## Risks / Trade-offs

- [Risk] Adjusting min width/height could shift row alignment in tight layouts -> Mitigation: preserve existing right-column container width and verify long-title truncation behavior remains unchanged.
- [Risk] Font metrics may make centered labels look slightly off between platforms -> Mitigation: verify on both iOS and Android and keep vertical alignment tied to existing typography settings.
- [Risk] Badge style updates may affect glow clipping -> Mitigation: validate glow layer still sits behind badge without clipping for one-digit and two-digit values.
