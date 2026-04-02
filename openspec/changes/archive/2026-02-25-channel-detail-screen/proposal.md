# Proposal: Channel Detail Screen (Reviews)

## Why

Users need a dedicated Channel Detail screen that shows all reviews for a channel so they can read and act on feedback. The screen exists as a placeholder; it must display reviews from the API and support per-review actions per Figma. Handling only `channelType` 1 and 2 keeps scope clear (type 3 uses another screen).

## What Changes

- **Channel Detail screen** shows a list of reviews for the channel, loaded via `GET /api/v1/app/reviews/:channelID`. Data is not paginated for now; list is shown in reversed order (newest first, chat-like).
- **Review list** is rendered from API response; each item shows review info and **3 action buttons** (same variant for all channels for now; channelType-specific 2 vs 3 buttons can be added when improving the screen).
- Layout reference: [Figma node 9855-46970](https://www.figma.com/design/NP6obvW40bwva3WG9baYE9/%D0%A2%D0%BE%D0%B2%D0%B5%D0%BA%D0%BE-%D0%9D%D0%BE%D0%B2%D0%BE%D0%B5--Copy-?node-id=9855-46970) (3-button variant). [Figma node 9839-2095](https://www.figma.com/design/NP6obvW40bwva3WG9baYE9/%D0%A2%D0%BE%D0%B2%D0%B5%D0%BA%D0%BE-%D0%9D%D0%BE%D0%B2%D0%BE%D0%B5--Copy-?node-id=9839-2095) reserved for future channelType-specific variants.
- **channelType 3** is out of scope: tapping a channel with `channelType` 3 SHALL NOT navigate to Channel Detail; the app SHALL open the other screen used for type 3.
- **Empty list** uses the design from [Figma node 9877-39528](https://www.figma.com/design/NP6obvW40bwva3WG9baYE9/%D0%A2%D0%BE%D0%B2%D0%B5%D0%BA%D0%BE-%D0%9D%D0%BE%D0%B2%D0%BE%D0%B5--Copy-?node-id=9877-39528).
- Review item types and API contract follow `docs/API.md` (Section 5, Reviews) and existing `ReviewItem` in `src/api/types/review.ts`.

**Non-goals (this change):** Pagination, pull-to-refresh, and actual implementation of button actions (e.g. reply/answer) beyond UI; those can be follow-up work.

## Capabilities

### New Capabilities

- **channel-detail-screen**: Channel Detail screen that displays reviews for a channel. Includes: loading reviews by `channelId` from API; showing list in reversed order without pagination; review row with info and 3 buttons (single variant for now); empty state per Figma; screen-controller pattern and typed `ReviewItem` from API.

### Modified Capabilities

- None. Channel Info screen (`channel-info-screen` spec) is separate (participants/locations tabs).

## Impact

- **Screens:** `src/screens/ChannelDetail/` — replace placeholder with full screen: controller hook, list, review item component(s), empty state.
- **API:** Use existing `reviewsByChannel(channelID)` and `ReviewItem`; no new endpoints.
- **Navigation:** Already has `ChannelDetail: { channelId: string }`; screen needs channel metadata (e.g. `channelType`) — from store or a small channel-by-id fetch if not in nav params.
- **Figma:** Three references (channelType 1, channelType 2, empty state) drive layout and copy; no new design system dependencies.
