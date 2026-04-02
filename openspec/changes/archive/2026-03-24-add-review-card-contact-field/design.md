## Context

The review card UI already renders several labeled rows, including `Автор`, but does not render reviewer contact information even when `userUrl` exists in the incoming review object. The requested behavior is a small UI extension with localized label text and strict conditional rendering to avoid empty rows.

## Goals / Non-Goals

**Goals:**
- Add a `Контакт:` row to `ReviewCard` immediately after the `Автор` row.
- Use the existing `userUrl` value from review data as the row value.
- Render nothing for contact when `userUrl` is absent or empty.
- Keep current visual structure and component composition unchanged.

**Non-Goals:**
- No backend/API contract changes.
- No URL validation, normalization, or click-to-open behavior changes.
- No redesign of other review card fields.

## Decisions

- **Decision: render conditionally at composition level in `ReviewCard`.**  
  This keeps `ReviewRow` reusable and stateless while making the display rule explicit where row order is defined.
  - Alternative considered: always render `ReviewRow` and hide internally for empty value. Rejected because it couples generic row rendering with field-specific business logic.
- **Decision: treat empty and whitespace-only contact URLs as missing.**  
  This prevents blank `Контакт:` rows caused by imperfect data payloads.
  - Alternative considered: check only `null`/`undefined`. Rejected because empty-string payloads would still produce low-quality UI.

## Risks / Trade-offs

- [Risk] Hidden row might mask upstream data quality issues if `userUrl` is often empty. -> Mitigation: behavior is intentional for UX; data quality can be monitored separately.
- [Trade-off] Contact remains plain text (not actionable link). -> Mitigation: this change limits scope; link behavior can be introduced as a separate capability if needed.
