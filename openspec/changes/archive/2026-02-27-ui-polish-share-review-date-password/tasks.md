## 1. Share icon appearance

- [x] 1.1 Add tintColor (or equivalent) to share icon Image in ReviewRow so the icon does not appear too dark; verify in ChannelDetail with reviews

## 2. Review card first string bold

- [x] 2.1 In ReviewCard, ensure title row (location name) uses bold style
- [x] 2.2 In ReviewCard, split or style source/date row so provider name (first segment) is bold; keep date and truncation behavior
- [x] 2.3 In ReviewCard, ensure "Автор:" label uses the same bold style as other first strings

## 3. Date pill full month

- [x] 3.1 In ChannelDetailScreen formatDateLabel, replace short month names with full genitive forms (января … декабря) and keep "Сегодня" unchanged

## 4. Password input cursor

- [x] 4.1 Reproduce jumpy cursor in password field (AuthScreen) on iOS and/or Android and note platform/font/height cause
- [x] 4.2 Apply minimal fix in Input (or Input.styles): consistent lineHeight/padding/height for secure TextInput so cursor stays stable; re-test
