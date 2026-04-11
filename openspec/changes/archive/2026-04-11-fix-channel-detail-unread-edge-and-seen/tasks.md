## 1. Implementation

- [x] 1.1 Синхронизация `atNewestListEdge` при initial scroll-to-first-unread (`applyScroll` + `finishInitialUnreadScrollAfterSuccessTimeout`).
- [x] 1.2 Разделение программного скролла `to-first-unread` / `to-newest` для предотвращения ложной newest-edge финализации.
- [x] 1.3 `.catch` на `reviewsMarkSeen` с dev-предупреждением.

## 2. Verification

- [x] 2.1 Ручная проверка: канал с непрочитанными — счётчик на FAB совпадает с списком каналов до просмотра; после дочитывания до конца — `seen` уходит, счётчик в списке уменьшается.
- [x] 2.2 iOS и Android: вход с большим числом непрочитанных, скролл к последним, FAB.
