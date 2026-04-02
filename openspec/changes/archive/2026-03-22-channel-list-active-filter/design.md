## Context

`GET /channels` is parsed with `channelItemSchema`, which already includes `active: boolean`. The Channels screen builds `DisplayChannelItem[]` in `useChannelsController` from the query result and runs `filterChannels` for search. Today every item is mapped and shown regardless of `active`.

## Goals / Non-Goals

**Goals:**

- Omit inactive channels from the data passed into the Channels list and search pipeline so the UI matches the delta spec.

**Non-Goals:**

- Server-side filtering or API changes.
- Hiding inactive channels on other screens that read `useChannelsList()` (e.g. resolving a channel by id elsewhere) unless a follow-up explicitly requires it.
- New user-visible copy for the empty state.

## Decisions

1. **Filter in `useChannelsController` (not in `channelsList` API wrapper)**
  Keeps React Query cache holding the full API result so other hooks that call `useChannelsList()` keep today’s behavior. Only the Channels list controller applies the active filter.
2. **Filter before `mapApiChannelToDisplay`**
  Inactive rows never enter `channels` or `displayChannels`, so `ChannelsScreen` empty states (`channels.length`, `displayChannels.length`) stay correct without screen changes.
3. **Strict check `active === true`**
  Treats missing or malformed values as excluded if the type ever loosens; current Zod schema guarantees boolean.

## Risks / Trade-offs

- **Inactive channel still reachable via deep link / another screen** → Acceptable non-goal; list-only filter. Follow-up can align other entry points if product requires it.
- **Tests or fixtures that expect inactive rows on the list** → Update or add controller-level expectations if any exist.

## Migration Plan

Ship with a normal app release; rollback by reverting the filter in the controller. No data migration.

## Open Questions

- None for the list-only scope.

