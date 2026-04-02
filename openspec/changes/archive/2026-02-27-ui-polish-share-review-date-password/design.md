# Design: UI polish (share, review card, date pill, password cursor)

## Context

Four small UI fixes: share icon appears too dark in ReviewRow; review cards don’t bold the first label per row; ChannelDetail date pill uses short month names; password Input cursor height is jumpy when typing. Current code: share icon is a 24×24 Image with no tint; ReviewCard uses plain Text for title, sourceDateText, and "Автор:"; formatDateLabel uses a short Russian month array; Input uses fixed height, textAlignVertical top, and includeFontPadding: false on Android.

## Goals / Non-Goals

**Goals:**

- Share icon in ReviewRow looks correct (not overly dark), via tint or style only.
- ReviewCard shows the first string of each logical row in bold (title row, source row, author row).
- Sticky date pill shows full month names (e.g. 27 февраля).
- Password field cursor height is stable while typing.

**Non-Goals:**

- Changing share icon asset or adding new assets; changing auth or API behavior; changing layout structure of ReviewCard or ChannelDetail.

## Decisions

1. **Share icon appearance**  
   Use `tintColor` on the Image in ReviewRow so the grey circle and arrow render in a lighter shade (e.g. theme secondary or a fixed light grey). Alternative: replace asset with a lighter PNG—rejected to avoid asset churn; tint is one place and reversible.

2. **Review card first-string bold**  
   In ReviewCard: keep title as one Text with bold style (it’s already the first “string” of the title row). For source/date line we have a single string "providerName, date"—split or render with two Text segments so the provider name (first segment) is bold. "Автор:" is already a separate label; ensure it uses the same bold style as other first strings. Use existing Text component and styles; add a bold variant or fontWeight in ReviewCard.styles for these leading segments.

3. **Date pill full month**  
   In ChannelDetailScreen, replace the short `months` array in formatDateLabel with full genitive forms (января, февраля, …, декабря) and keep the same format string (e.g. `${day} ${months[m - 1]}`). No new dependency; "Сегодня" unchanged.

4. **Password cursor**  
   Investigate: likely causes are (a) Android includeFontPadding / lineHeight mismatch for secure text, (b) Input height/padding computed from floating label leaving too little room, (c) font metrics differing when masked. Fix: ensure Input uses consistent lineHeight and minHeight for the text container; if needed, set explicit paddingVertical or height for the TextInput when secureTextEntry so the cursor doesn’t shift. Document finding in tasks; apply minimal style/constraint change (Input.styles or Input.tsx).

## Risks / Trade-offs

- **Share tint**: If the icon has mixed colours, tintColor will tint everything. Low risk for a single-icon asset; if it looks wrong we can switch to a lighter asset.
- **Bold first string**: Splitting "providerName, date" into two segments might affect truncation (e.g. numberOfLines). We keep one line and allow the first segment to be bold; truncation stays on the row.
- **Password cursor**: Fix is platform- and font-dependent. Mitigation: test on at least one Android and one iOS build; if jumpiness is platform-specific, scope the fix to that platform.
