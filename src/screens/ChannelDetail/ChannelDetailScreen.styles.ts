import { StyleSheet, Platform } from 'react-native';
import {
  CHANNEL_DETAIL_LIST_INSET_CONTENT_LEADING,
  CHANNEL_DETAIL_LIST_INSET_CONTENT_TRAILING,
  CHANNEL_DETAIL_REVIEW_ROW_TRAILING_INSET_SHIFT_PX,
  CHANNEL_DETAIL_REVIEW_ROW_LEADING_EXTRA_PX,
} from './channelDetailReviewRowLayout';
import { neutral, typography } from '../../types/theme';

/** Section date pills: base horizontal insets. */
const listRowHorizontalInset = Platform.select({
  android: {
    paddingLeft: CHANNEL_DETAIL_LIST_INSET_CONTENT_TRAILING,
    paddingRight: CHANNEL_DETAIL_LIST_INSET_CONTENT_LEADING,
  },
  default: {
    paddingLeft: CHANNEL_DETAIL_LIST_INSET_CONTENT_LEADING,
    paddingRight: CHANNEL_DETAIL_LIST_INSET_CONTENT_TRAILING,
  },
});

/** Review rows: FAB side 36−shift; chat side 16+extra (extra pulls card off the screen edge). */
const listRowReviewInset = Platform.select({
  android: {
    paddingLeft: Math.max(
      0,
      CHANNEL_DETAIL_LIST_INSET_CONTENT_TRAILING - CHANNEL_DETAIL_REVIEW_ROW_TRAILING_INSET_SHIFT_PX,
    ),
    paddingRight:
      CHANNEL_DETAIL_LIST_INSET_CONTENT_LEADING + CHANNEL_DETAIL_REVIEW_ROW_LEADING_EXTRA_PX,
  },
  default: {
    paddingLeft:
      CHANNEL_DETAIL_LIST_INSET_CONTENT_LEADING + CHANNEL_DETAIL_REVIEW_ROW_LEADING_EXTRA_PX,
    paddingRight: Math.max(
      0,
      CHANNEL_DETAIL_LIST_INSET_CONTENT_TRAILING - CHANNEL_DETAIL_REVIEW_ROW_TRAILING_INSET_SHIFT_PX,
    ),
  },
});

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listOuter: {
    flex: 1,
    position: 'relative',
  },
  sectionList: {
    flex: 1,
  },
  unreadBanner: {
    backgroundColor: '#000000',
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadBannerText: {
    color: '#FFFFFF',
    fontSize: typography.fontSize.xs,
    fontFamily: typography.fontFamily.default,
    lineHeight: Math.round(typography.fontSize.xs * 1.45),
    includeFontPadding: false,
  },
  unreadBannerInline: {
    alignSelf: 'stretch',
    backgroundColor: '#000000',
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  listContent: {
    paddingBottom: 16,
    alignItems: 'stretch',
  },
  listRowInsetWrap: {
    alignSelf: 'stretch',
    width: '100%',
    ...listRowReviewInset,
  },
  listItemWrap: {
    alignSelf: 'stretch',
    width: '100%',
  },
  loadingCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorMessage: {
    textAlign: 'center',
    marginBottom: 12,
  },
  retryLink: {
    textDecorationLine: 'underline',
  },
  stickyPillWrap: {
    position: 'absolute',
    top: 8,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1,
  },
  datePill: {
    alignSelf: 'center',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 9999,
    overflow: 'hidden',
  },
  datePillText: {
    fontSize: 11,
    fontFamily: typography.fontFamily.medium,
    color: neutral[500],
  },
  sectionHeaderSpacer: {
    width: '100%',
    paddingVertical: 8,
    alignItems: 'center',
    ...listRowHorizontalInset,
  },
  fabWrap: {
    position: 'absolute',
    right: 16,
    bottom: 0,
    zIndex: 2,
    alignItems: 'center',
  },
  fabColumn: {
    alignItems: 'center',
  },
  /** Figma: count pill above circular control (frame y offset ≈ −7 vs 32×32). */
  fabBadgeAbove: {
    marginBottom: -7,
    zIndex: 1,
    backgroundColor: neutral[800],
    paddingHorizontal: 8,
    paddingVertical: 3,
    minWidth: 24,
    minHeight: 22,
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabButton: {
    padding: 7,
    borderRadius: 9999,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    width: 30,
    height: 30,
    ...Platform.select({
      ios: {
        shadowColor: '#171717',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      default: {
        elevation: 2,
      },
    }),
  },
  fabButtonPressed: {
    opacity: 0.85,
  },
  /** `back.png` points left; −90° → chevron-down for scroll-to-latest. */
  fabScrollIconRotate: {
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: '-90deg' }],
  },
  fabScrollIconImg: {
    width: 16,
    height: 16,
  },
  /** Channel list pill tokens: UI Label/Medium 13 / 500 — readable counts. */
  fabBadgeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: typography.fontFamily.medium,
    lineHeight: 18,
    textAlign: 'center',
    includeFontPadding: false,
  },
});
