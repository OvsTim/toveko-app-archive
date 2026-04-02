# UI polish: share icon, review card labels, date pill, password cursor

## Why

Several small UI issues affect perceived quality: the share icon reads darker than intended, review cards don’t emphasize the first label in each row, the date pill uses abbreviated months, and the password field cursor appears jumpy when typing. Fixing these improves consistency and polish without changing behavior.

## What Changes

- **Share icon**: Adjust appearance of `share.png` where it’s used (ReviewRow) so it no longer looks too dark—e.g. via `tintColor` or a lighter background so the icon matches the intended look.
- **Review card first string bold**: In ReviewCard, render the first “word” or label of each logical row in bold (e.g. location name in title row, provider name in source line, “Автор” in author row) so the first string of each row is visually emphasized.
- **Date pill full month**: In ChannelDetailScreen’s sticky date pill, show full month names (e.g. января, февраля) instead of abbreviations (янв, фев).
- **Password input cursor**: Investigate and fix jumpy cursor height when typing in the password field (AuthScreen / Input with `secureTextEntry`), so the cursor stays stable.

## Capabilities

### New Capabilities

- `share-icon-appearance`: Share icon used in ReviewRow is lightened or tinted so it doesn’t appear darker than intended.
- `review-card-first-string-bold`: ReviewCard shows the first string of each row (e.g. Нетмонет, Сыроварня, Контакт, Автор) in bold.
- `date-pill-full-month`: Channel detail sticky date pill displays full month names (e.g. 27 февраля) instead of short forms.
- `password-input-cursor`: Password Input has stable cursor height while typing; investigation and fix for jumpiness.

### Modified Capabilities

- (none; no existing requirement changes to main specs)

## Impact

- **Code**: `src/components/ReviewRow/` (share icon), `src/components/ReviewCard/` (bold first strings), `src/screens/ChannelDetail/ChannelDetailScreen.tsx` (date formatting), `src/components/Input/` and possibly `Input.styles.ts` (password cursor).
- **Assets**: Possibly `src/assets/icons/share.png` or only its usage (tint/background).
- **APIs / dependencies**: None.
- **Systems**: UI only; no backend or config changes.
