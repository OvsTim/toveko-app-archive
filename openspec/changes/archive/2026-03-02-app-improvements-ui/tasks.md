# Tasks: app-improvements-ui

## 1. Channel item — description alignment

- [x] 1.1 Locate channel item component and its styles in tovecoApp (e.g. ChannelItem or list item that shows avatar + description)
- [x] 1.2 Center channel description vertically relative to the avatar (e.g. justifyContent: 'center' on the text container or align row so description aligns with avatar center)

## 2. Review item — typography

- [x] 2.1 Locate review item component and its styles in tovecoApp
- [x] 2.2 Increase fontSize by 2 for all text styles except the review time; leave review time style unchanged

## 3. Channel info — collapsed empty view

- [x] 3.1 Locate channel info component and where collapsed state is rendered
- [x] 3.2 In collapsed state, render an empty View in the avatar slot (same dimensions as avatar slot if needed); remove or conditionally hide the avatar

## 4. Channel info — name-to-participants margin

- [x] 4.1 In channel info styles, set margin between channel name and participants counter to 2px (e.g. marginTop: 2 or gap: 2 on the container)

## 5. Verification

- [ ] 5.1 Verify layout and fonts on iOS and Android (per design risks)
