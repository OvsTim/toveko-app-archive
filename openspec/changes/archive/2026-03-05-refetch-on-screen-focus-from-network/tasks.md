# Tasks: Refetch on screen focus from network

## 1. Channels screen

- [x] 1.1 In `useChannelsController`, add `useFocusEffect` from React Navigation and call `refetch()` when the Channels screen gains focus (per design: refetch from network on focus).

## 2. Profile screen

- [x] 2.1 In `useProfileController`, add `useFocusEffect` and call `refetch()` for the user info query when the Profile screen gains focus.

## 3. Channel Detail screen

- [x] 3.1 In `useChannelDetailController`, add `useFocusEffect` and call refetch for the queries used on that screen (reviews, and channel accounts if displayed) when the Channel Detail screen gains focus.

## 4. Channel Info screen

- [x] 4.1 In `useChannelInfoController`, add `useFocusEffect` and call refetch for the channel-scoped queries (channel accounts, channel places; and channels list if needed for context) when the Channel Info screen gains focus.

## 5. Verification

- [ ] 5.1 Manually verify: navigating to Channels, Profile, Channel Detail, and Channel Info each triggers a network refetch for the relevant queries (e.g. via network tab or logs). Ensure no duplicate refetch on first mount causes incorrect behavior.
