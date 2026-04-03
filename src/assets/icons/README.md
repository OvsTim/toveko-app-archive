# Icons (3x)

Download icons from Figma at **3x resolution** and place them here.

Use **absolute path** when downloading (e.g. export path in Figma).
Use **relative path** in code, e.g. `require('../assets/icons/iconName@3x.png')` or via `@assets/icons/...`.

**icon-avatar-reporting.png** – Used for channel type 3 (reporting) avatars. Replace the placeholder with the Figma export from the Avatar component (node 10365-16220): dark circle with **white** icon, so it’s visible on the dark avatar background.

**icon-channels-empty.png** – Channels list empty state (“каналы не подключены”). Export from Figma Channels / No empty frame (node `12735:4382`, layer Union) at **3x** as PNG with transparency. Exported in repo from `Screen 2.5/Channels/Union.png`, renamed to `icon-channels-empty.png`. Use via `iconChannelsEmpty` in `index.ts` in `ChannelsEmptyState`.

**message-square-text.png** – Channel detail empty state (no reviews). Export from Figma “Icon / message-square-text” (node 9919-3189) at 3x. Used in `ChannelDetailEmptyState` with `require('./message-square-text.png')`.
