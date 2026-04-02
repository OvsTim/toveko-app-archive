## 1. Review card contact field rendering

- [ ] 1.1 Update `ReviewCard` row composition to include `Контакт:` immediately after `Автор`.
- [ ] 1.2 Add conditional rendering so the contact row appears only when `userUrl` is non-empty after trimming.

## 2. Verification

- [ ] 2.1 Verify review cards with populated `userUrl` show `Контакт:` with the exact URL value.
- [ ] 2.2 Verify review cards without `userUrl` (or with blank value) do not render the contact row.
