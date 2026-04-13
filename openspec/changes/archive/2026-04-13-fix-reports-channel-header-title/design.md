## Context

`ChannelDetailHeader` defines `channelName: string` and uses it for the title row and avatar initials. `ReportsChannelDetailScreen` still used an outdated prop name after a header API change.

## Decision

Bind `channelName` to the same source as before the regression: the `name` field on the channel row resolved from `useChannelsList()` for the current `channelId` (`c.channel?.name ?? ''`). No new controller surface is required unless we later centralize header strings.

## Risks

- Brief empty title if the channels query has not returned yet; this matches the standard channel detail screen pattern and resolves when the list loads.
