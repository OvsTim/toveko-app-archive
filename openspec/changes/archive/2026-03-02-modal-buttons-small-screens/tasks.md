# Tasks: Modal buttons on small screens (width)

## 1. ReviewCardButtons confirm modal

- [x] 1.1 Add `useWindowDimensions()` in ReviewCardButtons and set modal card width from window (e.g. `width * 0.9` or `maxWidth: width * 0.9`) via style array so the card never overflows the viewport horizontally (design §1).
- [x] 1.2 Ensure modal content and button row have no width overflow (card width drives layout; buttons already use flex: 1).

## 2. ProfileScreen logout modal

- [x] 2.1 Add `useWindowDimensions()` in ProfileScreen and set modal card width from window (e.g. `width * 0.9` or `maxWidth: width * 0.9`) via style array so the card never overflows the viewport horizontally (design §1).
- [x] 2.2 Remove or relax `minWidth: 120` on modal buttons so the button row fits within the card on narrow screens; buttons SHALL share space (e.g. flex: 1) without horizontal overflow (design §2).

## 3. Verification

- [ ] 3.1 Manually verify both modals on a narrow viewport (e.g. iPhone SE 2nd gen or simulator): full card and button row visible, no horizontal cropping; buttons tappable (spec scenarios).
