import { Platform, StyleSheet } from 'react-native';
import { neutral, spacing, radius, typography } from '../../types/theme';

const IS_IOS = Platform.OS === 'ios';
const SEARCH_CONTROL_HEIGHT = 36;

/** Figma 9782-2488, 9782-2098, 9782-5994: padding 12 16, gap 12, shadow 0 1 0 rgba(23,23,23,0.05). */
export const styles = StyleSheet.create({
  header: {
    backgroundColor: neutral[100],
    paddingVertical: spacing['3x'],
    paddingHorizontal: spacing['4x'],
    shadowColor: '#171717',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 0,
    elevation: 1,
    width: '100%',
  },
  contentRowSlot: {
    minHeight: 36,
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconButton: {
    width: 32,
    height: 32,
    borderRadius: radius.s,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageTitle: {
    fontFamily: typography.fontFamily.default,
    fontWeight: '500',
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: -0.005,
    color: neutral[950],
  },
  icon: {
    width: 20,
    height: 20,
  },
  searchCancelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  searchInputWrap: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    height: SEARCH_CONTROL_HEIGHT,
    paddingLeft: spacing['2x'],
    paddingRight: spacing['2x'],
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: neutral[200],
    borderRadius: radius.l,
  },
  searchIcon: {
    width: 16,
    height: 16,
    marginRight: spacing['1.5x'],
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    margin: 0,
    padding: 0,
    paddingHorizontal: 0,
    height: SEARCH_CONTROL_HEIGHT,
    alignSelf: 'center',
    fontFamily: typography.fontFamily.default,
    fontSize: 14,
    lineHeight: 20,
    color: neutral[950],
    ...(IS_IOS
      ? {
          paddingTop: 0,
          paddingBottom: 6,
          textAlignVertical: 'center',
        }
      : {
          textAlignVertical: 'center',
          includeFontPadding: false,
        }),
  },
  searchInputPlaceholderOnlyIos: {
    ...(IS_IOS
      ? {
          paddingBottom: 4,
        }
      : {}),
  },
  searchPlaceholder: {
    fontFamily: typography.fontFamily.default,
    fontSize: 14,
    lineHeight: 20,
    color: '#A3A3A3',
    // Align the placeholder text visually centered in the control on iOS.
  },
  clearButton: {
    padding: spacing.x,
    marginLeft: spacing.x,
    alignSelf: 'center',
  },
  closeIcon: {
    width: 20,
    height: 20,
  },
  cancelAction: {
    marginLeft: spacing['2.5x'],
    minWidth: 56,
    alignItems: 'flex-end',
  },
  cancelLabel: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 13,
    lineHeight: 18,
    color: neutral[950],
  },
});
