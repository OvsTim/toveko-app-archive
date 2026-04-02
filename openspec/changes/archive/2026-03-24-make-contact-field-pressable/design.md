## Context

`ReviewCard` already renders the `Контакт` row from review data, but the value is static text. The request is to make this value actionable when it contains either an email or a phone number. The implementation should stay simple, avoid adding libraries, and keep behavior predictable for malformed values.

## Goals / Non-Goals

**Goals:**
- Detect whether the contact value is an email or a phone number with simple local validation.
- Open supported contact values through platform-default handlers (`mailto:` / `tel:`).
- Keep the current row rendering and avoid regressions for cards without contact.

**Non-Goals:**
- Full RFC-compliant email validation.
- International phone parsing/formatting libraries.
- UI redesign of the review card beyond making value pressable when valid.

## Decisions

- Validate and map contact inside `ReviewCard`:
  - Email is detected by a basic pattern with one `@` and a domain suffix.
  - Phone is detected only when value has no `@` and includes only digits/`+`/`-`/space/parentheses.
- Keep a single computed `contactLink` (`mailto:` or `tel:`) and render `Pressable` only when it exists.
- Use `Linking.openURL` directly in `onPress`; avoid modal confirmations to keep flow lightweight.
- Sanitize phone before opening by removing spaces, dashes, and parentheses for stable `tel:` links.

## Risks / Trade-offs

- [Basic validator can classify edge cases incorrectly] -> Keep rules intentionally narrow and fail safe (non-pressable when uncertain).
- [Some devices may not have a handler for a scheme] -> Trigger is limited to standard `mailto:`/`tel:` formats commonly supported by OS defaults.
- [Slightly different interaction semantics for contact row] -> Only the value becomes pressable, label stays static to minimize accidental taps.
