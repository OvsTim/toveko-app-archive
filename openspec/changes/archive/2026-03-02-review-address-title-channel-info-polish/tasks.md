## 1. Review card address title

- [x] 1.1 Add placeTitle style (semibold) in ReviewCard.styles.ts for first word of address
- [x] 1.2 In ReviewCard.tsx split placeText on first space; render first segment with placeTitle, remainder with place style (or whole string as title if no space)

## 2. Channel Info participants spacing

- [x] 2.1 Confirm subtitle in ChannelInfoHeader.styles.ts has marginTop 2 and marginBottom 16 (already applied)

## 3. Channel Info header scroll interpolation

- [x] 3.1 Expose scroll offset (Animated.Value or number) from tab lists to ChannelInfoScrollContext
- [x] 3.2 In ChannelInfoHeader drive expanded/collapsed visuals by interpolating over scroll range (height, opacity, translateY) like ChannelsHeader; collapse range ~80–100px from top
- [x] 3.3 Simplify or remove threshold buffers in channelInfoScrollConstants/ChannelInfoScrollContext if no longer needed for interpolation-driven header
