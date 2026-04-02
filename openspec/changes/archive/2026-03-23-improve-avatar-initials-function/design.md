## Context

Channel names are converted to 1-2 avatar initials in UI surfaces such as channel lists and headers. The current extraction path treats punctuation as valid tokens in some inputs, which causes malformed initials for names containing parenthetical parts (for example, `Ресторан (Лифшиц)` becomes `Р(`).

This is a localized behavior fix in text parsing logic; no API or storage changes are required.

## Goals / Non-Goals

**Goals:**
- Return letter-only initials for channel names.
- Correctly handle parenthetical and punctuation-heavy names by extracting letters from meaningful tokens.
- Keep current behavior stable for already-correct simple names.

**Non-Goals:**
- Changing avatar styling, fallback colors, or UI layout.
- Transliteration or locale-dependent letter normalization.
- Broad renaming logic beyond initials extraction.

## Decisions

- Use a Unicode letter-aware tokenizer for initials generation.
  - Rationale: regex based on letter classes avoids punctuation (`(`, `-`, `_`, etc.) becoming initials while preserving Cyrillic and Latin scripts.
  - Alternative considered: stripping only a fixed punctuation list. Rejected because it is brittle and misses edge characters.

- Build initials from the first letter of the first two valid tokens.
  - Rationale: consistent with existing avatar compactness and expected behavior for names with parenthetical surnames (`Ресторан (Лифшиц)` -> `РЛ`).
  - Alternative considered: prefer only outer non-parenthetical content. Rejected because parenthetical content is still meaningful naming data.

- Keep a safe fallback for inputs without letters.
  - Rationale: prevents empty string regressions for symbol-only names.
  - Alternative considered: returning empty initials. Rejected due to degraded UI fallback behavior.

## Risks / Trade-offs

- [Risk] Slight behavior changes for rare symbol-heavy names that previously surfaced symbols as initials.  
  -> Mitigation: add focused tests for mixed punctuation patterns to lock intended outcomes.

- [Risk] Regex behavior differences across JS engines for Unicode properties.  
  -> Mitigation: use a conservative pattern supported by the project runtime and validate with unit tests.

## Migration Plan

- Ship as a regular client update with no data migration.
- If an unexpected regression appears, rollback by reverting the initials helper change only.

## Open Questions

- None for this scope.
