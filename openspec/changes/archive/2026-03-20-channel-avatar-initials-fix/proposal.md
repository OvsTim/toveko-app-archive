## Why

Channel avatar initials sometimes show symbols instead of letters — e.g. "Товеко - генератор отзывов" renders "Т-" because the dash segment is picked up as the second initial. Users expect two meaningful letters from the channel name.

## What Changes

- Fix `getAvatarLetters` to skip segments that contain no letter characters when building the two-initial result.

## Capabilities

### New Capabilities

_(none — this is a bug fix to an existing utility)_

### Modified Capabilities

- `channel-avatar-initials`: The initials extraction algorithm must ignore purely-symbolic segments (e.g. `-`, `—`, `•`, `|`) and select the first letter-bearing segment instead.

## Impact

- `src/utils/avatarLetters.ts` — only file changed
- `src/utils/avatarLetters.test.ts` — test coverage for the new behavior (if it exists, extend; otherwise create)
- All call sites (`ChannelCard`, `ChannelInfoHeader`, `ChannelInfoExpandedContent`) pick up the fix automatically via the shared utility
