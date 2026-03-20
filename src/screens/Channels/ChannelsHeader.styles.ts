import { Platform, StyleSheet } from 'react-native';
import { neutral, spacing, radius, typography } from '../../types/theme';

const IS_IOS = Platform.OS === 'ios';
const SEARCH_INPUT_PADDING_VERTICAL_DEFAULT = 8;
const SEARCH_INPUT_PADDING_VERTICAL_IOS = 0;
const SEARCH_INPUT_PADDING_VERTICAL_IOS_FOCUSED = 0;
const SEARCH_INPUT_TEXT_TRANSLATE_Y_IOS = -3;
const SEARCH_INPUT_TEXT_TRANSLATE_Y_ANDROID = -1;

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
    width:'100%',
  },
  /** Row 1 initial: left spacer (match profile width) + Title (centered) + Profile. marginBottom animated in header. */
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleSpacer: {
    width: 32,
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
  profileButton: {
    width: 32,
    height: 32,
    borderRadius: radius.s,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIcon: {
    width: 20,
    height: 20,
  },
  /** Row: Search + 10px spacer + Cancel. Full width so cancel sits to the right of the input. */
  searchCancelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  /** Fixed 10px gap between search input end and cancel button. */
  searchCancelSpacer: {
    width: 10,
    minWidth: 10,
    flexShrink: 0,
  },
  /** Cancel button in flow (right of spacer). Width matches CANCEL_BUTTON_LAYOUT_WIDTH. Animates opacity + translateX. */
  cancelButtonAbsolute: {
    width: 56,
    flexShrink: 0,
    justifyContent: 'center',
  },
  searchInputWrap: {
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    height: 36,
    paddingLeft: spacing['2x'],
    paddingRight: spacing.x,
    paddingVertical: IS_IOS ? SEARCH_INPUT_PADDING_VERTICAL_IOS : SEARCH_INPUT_PADDING_VERTICAL_DEFAULT,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: neutral[200],
    borderRadius: radius.l,
  },
  searchInputWrapFocused: {
    paddingVertical: IS_IOS ? SEARCH_INPUT_PADDING_VERTICAL_IOS_FOCUSED : 2,
    paddingRight: 2,
    borderColor: neutral[300],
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
    height: 36,
    alignSelf: 'stretch',
    // `textAlignVertical` is mostly an Android-only workaround.
    // Use a transform-based centering that behaves consistently across platforms.
    transform: [{ translateY: IS_IOS ? SEARCH_INPUT_TEXT_TRANSLATE_Y_IOS : SEARCH_INPUT_TEXT_TRANSLATE_Y_ANDROID }],
    fontFamily: typography.fontFamily.default,
    fontSize: 14,
    lineHeight: 20,
    color: neutral[950],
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
  },
  closeIcon: {
    width: 20,
    height: 20,
  },
  /** Figma 9782-6338: Button padding 5.5px 0px, Ghost Small, UI Label/Medium. */
  cancelButton: {
    paddingVertical: 5.5,
    paddingHorizontal: 0,
    marginLeft:-32,
  },
  cancelLabel: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 13,
    lineHeight: 18,
    color: neutral[950],
  },
  /** Initial state: tappable search row (placeholder only). */
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchAnimatedWrap: {
    overflow: 'hidden',
  },
  /** Placeholder-only field in initial state: same visual as input. */
  searchPlaceholderWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 36,
    paddingLeft: spacing['2x'],
    paddingRight: spacing.x,
    paddingVertical: IS_IOS ? SEARCH_INPUT_PADDING_VERTICAL_IOS : SEARCH_INPUT_PADDING_VERTICAL_DEFAULT,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: neutral[200],
    borderRadius: radius.l,
  },
});
