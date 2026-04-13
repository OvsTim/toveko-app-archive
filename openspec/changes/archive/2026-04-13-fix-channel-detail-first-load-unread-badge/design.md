## Context

`useChannelDetailController` берёт `channel` из `useChannelsList()`. На первом входе строка канала может быть устаревшей (например, `unreadCount = 0`), в то время как в route params уже есть `listUnreadCount > 0` из карточки канала. Текущая логика предпочитает `channelFromList`, и unread baseline может стартовать с нуля до следующей синхронизации списка.

## Decision

1. Ввести мягкий merge для first-load: когда `channelFromList` существует, но route hint (`listUnreadCount`) больше, использовать `max(channelFromList.unreadCount, listUnreadCount)` как effective unreadCount в локальном `channel` snapshot контроллера.
2. Не менять курсор seen (`lastSeenReviewID`, `lastSeenTimeCreated`) и прочие поля канала; merge касается только unreadCount для инициализации/показа бейджа.
3. Для baseline unread учитывать строгий cursor-derived unread как приоритетный источник, если он положительный, даже когда `channel.unreadCount` временно отстаёт и равен 0.
4. Добавить одноразовую гидрацию `GET /channels` в текущем визите Channel Detail, если после загрузки отзывов unread-метаданные канала отсутствуют или выглядят stale (`unreadCount = 0` и route hint тоже 0/пустой).
5. Оставить текущие guard-правила unread lifecycle без изменений (монотонность, bounded decrement, logic around newest edge).

## Risks

- Если route hint временно больше актуального серверного unread, UI может кратковременно показать чуть больший счётчик. Это ограничено `min(serverishUnread, localUnreadRows)` и нормализуется при следующей синхронизации канала.
