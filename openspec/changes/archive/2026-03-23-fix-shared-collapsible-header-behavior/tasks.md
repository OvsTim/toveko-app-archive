## 1. Shared header state refactor

- [ ] 1.1 Locate `channel info` collapsible header and tab container flow; identify where per-tab/header state is currently coupled.
- [ ] 1.2 Remove the item-count freeze branch (10-15 users threshold) from header collapse logic.
- [ ] 1.3 Introduce a single shared header collapse source of truth in the `channel info` controller/container.

## 2. Per-tab scroll preservation

- [ ] 2.1 Store and maintain independent scroll offsets for both tabs.
- [ ] 2.2 On tab switch, restore each tab's own list position while keeping shared header collapse state.
- [ ] 2.3 Clamp and reconcile scroll/header offsets to avoid jumps during rapid tab switching.

## 3. Short-content collapse support

- [ ] 3.1 Update scroll/gesture handling so header collapse can progress even when content height is shorter than viewport.
- [ ] 3.2 Add stable footer spacer for very short lists (1-2 rows) to guarantee collapse range.
- [ ] 3.3 Update short-list snap rule so any positive drag snaps header to collapsed.
- [ ] 3.4 Keep existing header style constants unchanged while wiring the new collapse behavior.
- [ ] 3.5 Validate behavior for low item counts, including around 10-15 users and 1-2 items.

## 4. Verification and platform checks

- [ ] 4.1 Verify functional parity for collapse and tab switching behavior on iOS.
- [ ] 4.2 Verify functional parity for collapse and tab switching behavior on Android.
- [ ] 4.3 Add or update tests/manual test notes covering shared header state, independent tab scroll, and short-list collapse.
