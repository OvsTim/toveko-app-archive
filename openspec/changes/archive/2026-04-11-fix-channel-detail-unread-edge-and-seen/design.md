## Context

Инвертированный `SectionList` с `initialScrollIndex` не всегда синхронно отдаёт `onScroll` с корректным `contentOffset` для `isAtNewestEdgeForInvertedList`. Дефолт `atNewestListEdge === true` при входе скрывает FAB (`!atNewestListEdge`). После `scrollToLocation` к первому непрочитанному первый же обработчик программного скролла мог трактовать позицию как «у последнего края» и вызывать `finalizeUnreadAtNewestEdge`, обнуляя счётчик и отправляя `seen` по самому новому отзыву без просмотра хвоста непрочитанных.

## Decision

1. При старте `applyScroll` для first-unread выставлять `atNewestListEdge` в false и повторять после таймаута выравнивания, если был target first-unread.
2. Ввести `programmaticScrollIntentRef`: `to-first-unread` | `to-newest`. В ветке программного `onScroll` финализацию newest-edge + seen выполнять только для намерения `to-newest` (кнопка «к последним»), не для первого непрочитанного.
3. Ошибки `reviewsMarkSeen` логировать через `console.warn` в `__DEV__`.

## Risks

- Дублирующий `seen` при нажатии FAB и последующем событии скролла для `to-newest` остаётся в зоне существующего throttle; при необходимости сузить отдельной задачей.

## Follow-up (2026-04-11)

**Ранний вызов initial scroll:** `runInitialUnreadScrollIfNeeded(null, 0)` из экрана до появления `channel` и/или `reviews` выставлял `initialUnreadScrollFinishedRef = true`. Когда позже появлялся target первого непрочитанного, срабатывало `if (initialUnreadScrollFinishedRef.current) return` — скролл к первому непрочитанному не выполнялся. Исправление: вызывать `runInitialUnreadScrollIfNeeded` только при `channel != null && reviews.length > 0`; в контроллере сбрасывать ложный finished при появлении target.

**Счётчик FAB/баннера оставался нулём при логах `nextCount: 60`:** эффект «не давать счётчику расти выше последнего зафиксированного значения» сравнивал новое значение с `prev === 0` и откатывал любое увеличение (включая первый hydrate 0 → N). Исправление: ограничивать только рост **выше положительного** high-water mark (`prev > 0`).

**Канал не в кэше списка:** `normalizeChannelIdParam`, опциональный `listUnreadCount` в навигации, `provisionalChannelForUnreadListHint`, одноразовый `queryClient.fetchQuery` для `channels`, пока id не появился в кэше.

**Курсор vs список отзывов:** `collectUnreadRowsForChannel` — строгий курсор и fallback на новейшие N при рассинхроне; нормализация Unix s/ms в сравнениях.

**Скролл к первому непрочитанному:** `firstUnreadScrollTargetResolved` в экране, пока индексы не готовы; дедуп расписания initial scroll по ключу `(sectionIndex, itemIndex)` при повторных проходах эффекта с тем же target.

**Экспорт `ReviewRow`:** обёртка `React.memo` + `export const` в связке с реэкспортом давала `undefined` на Android; оставлен обычный `export function ReviewRow`.
