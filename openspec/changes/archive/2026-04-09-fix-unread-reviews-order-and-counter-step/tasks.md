## 1. Entry at first unread review

- [x] 1.1 In Channel Detail review list/controller logic, derive a deterministic first-unread anchor from the final sorted dataset and use it as initial list position on channel open.
- [x] 1.2 Keep `Непросмотренные отзывы` as an inline separator row between read and unread blocks when unread exists.
- [x] 1.3 Ensure marker is not rendered when opening a channel with zero unread reviews.
- [x] 1.4 Verify open-channel flow shows earliest unread review immediately on screen.

## 2. Per-review unread counter progression

- [x] 2.1 Adjust local unread-consumption state updates so top-right unread counter decrements by one per consumed review in scroll progression order.
- [x] 2.2 Preserve existing network batching/throttling behavior for `seen` requests while decoupling UI decrement granularity from merged transport sends.

## 3. Validation

- [x] 3.1 Validate both scenarios manually (open channel with multiple unread + long scroll through unread block) and confirm first-unread entry, inline marker separation behavior, and one-by-one counter updates.
- [x] 3.2 Run lint/tests for touched files and resolve any introduced issues.
