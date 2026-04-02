## 1. Fix

- [x] 1.1 Update `getAvatarLetters` in `src/utils/avatarLetters.ts` to filter segments to letter-bearing ones (using `\p{L}` Unicode property) before picking initials

## 2. Tests

- [x] 2.1 Add/update unit tests in `src/utils/avatarLetters.test.ts` covering: dash-separated name, multiple symbol segments, single word, empty string
