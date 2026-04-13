## 1. Implementation

- [x] 1.1 Добавить merge unreadCount между `channelFromList` и route `listUnreadCount` в `useChannelDetailController` для first-load baseline.
- [x] 1.2 Убедиться, что merge не влияет на курсор seen и существующую finalize/decrement логику.
- [x] 1.3 Добавить/обновить тесты на регресс first-load (кэш 0, hint > 0).
- [x] 1.4 Для baseline unread использовать strict cursor-derived unread, если он положительный и server unread временно 0.
- [x] 1.5 Добавить одноразовую гидрацию channels для кейса stale unread metadata на первом входе.

## 2. Verification

- [x] 2.1 Открытие канала с `listUnreadCount > 0` и устаревшим `channel.unreadCount = 0` сразу показывает бейдж (покрыто unit-тестом merge route hint).
- [x] 2.1.1 Открытие канала с `channel.unreadCount = 0`, но cursor-derived unread > 0, не залипает в нуле (покрыто unit-тестом strict unread count).
- [x] 2.1.2 При stale unread metadata запускается one-shot hydration channels (покрыто unit-тестом условия refetch).
- [x] 2.2 Поведение scroll-to-latest и seen-update не меняется (подтверждено ручной проверкой после фикса).
