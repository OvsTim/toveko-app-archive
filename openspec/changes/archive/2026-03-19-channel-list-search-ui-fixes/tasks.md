## 1. Search visibility on scroll-up

- [ ] 1.1 Identify ChannelList scroll direction source (screen/controller/hook) and expose a reliable "scrolled up" signal for UI state.
- [ ] 1.2 Update ChannelList rendering so search is hidden on initial render and shown only after upward scroll starts.
- [ ] 1.3 Verify search visibility behavior does not break existing filtering interactions.

## 2. Search input visual consistency

- [ ] 2.1 Align placeholder and entered value vertical metrics (padding/lineHeight/font settings) so both states render identically.
- [ ] 2.2 Update search icon tint to use the same color token/value as placeholder text.
- [ ] 2.3 Validate input appearance on iOS and Android for parity.

## 3. No-channels placeholder polish

- [ ] 3.1 Update no-channels placeholder style to use a lighter text color token/value.
- [ ] 3.2 Center no-channels placeholder within the screen's empty-state container.
- [ ] 3.3 Match no-channels placeholder font style to the search input typography.

## 4. Regression checks

- [ ] 4.1 Manually test ChannelList states: initial load, scroll down only, scroll up, typed search, and empty data.
- [ ] 4.2 Confirm no layout regressions with loading/refresh and different device sizes.
