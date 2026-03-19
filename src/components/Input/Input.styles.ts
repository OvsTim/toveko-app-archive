import { Platform, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../../types/theme';
import type { InputState } from './Input';

const inputHeightFigma = 56;
const inputHeight = Platform.OS === 'ios' ? inputHeightFigma + spacing.x : inputHeightFigma;
const iconSize = 14;
const passwordIconSize = iconSize + 4;
const iconSizeRight = 24;
const horizontalPadding = spacing.md;
const borderWidth = 1.5;
const floatingLabelFontSize = typography.fontSize.sm;
const floatingLabelTop = spacing.x;
const floatingLabelBottom = spacing.x;
const placeholderFontSize = typography.fontSize.md;
const topPadding = floatingLabelTop + floatingLabelFontSize + floatingLabelBottom;
const bottomPadding = spacing['2x'];
const rightIconAreaWidth = iconSizeRight + spacing.xs;
const inputLineHeight = typography.lineHeight.md;
const inputContentHeight = inputHeight - topPadding - bottomPadding;

export const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.sm,
  },
  label: {
    marginBottom: spacing.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    height: inputHeight,
    paddingHorizontal: horizontalPadding,
    paddingTop: topPadding,
    paddingBottom: bottomPadding,
    borderWidth,
    borderRadius: radius.l,
    backgroundColor: colors.background.input,
  },
  floatingLabelWrap: {
    position: 'absolute',
    left: horizontalPadding,
    right: horizontalPadding + rightIconAreaWidth,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    pointerEvents: 'none',
  },
  floatingLabelWrapWithLeftIcon: {
    left: horizontalPadding + iconSize + spacing.sm,
  },
  floatingLabelText: {
    fontFamily: typography.fontFamily.default,
    color: colors.text.placeholder,
    fontWeight: typography.fontWeight.regular,
  },
  floatingLabelTextFloated: {
    fontFamily: typography.fontFamily.default,
    color: colors.text.secondary,
  },
  input: {
    flex: 1,
    height: inputContentHeight,
    paddingHorizontal: 0,
    paddingTop: spacing.x,
    paddingBottom: spacing.x,
    fontFamily: typography.fontFamily.default,
    fontSize: placeholderFontSize,
    lineHeight: inputLineHeight,
    color: colors.text.primary,
    minHeight: 0,
  } as const,
  inputAlignTop: {
    textAlignVertical: 'top',
    ...(Platform.OS === 'android' && { includeFontPadding: false }),
  } as const,
  /** Single-line secure field: center-aligned text/cursor to avoid jumpy cursor from font metrics. */
  inputSecureCenter: {
    textAlignVertical: 'center',
  } as const,
  /** Android secure fields can flicker with custom font rendering; use system default there. */
  inputSecureAndroidStable: {
    ...(Platform.OS === 'android' ? { fontFamily: undefined, includeFontPadding: false } : {}),
  } as const,
  inputWithLeftIcon: {
    marginLeft: iconSize + spacing.sm,
  },
  inputWithRightIcon: {
    marginRight: rightIconAreaWidth,
  },
  leftIcon: {
    width: iconSize,
    height: iconSize,
  },
  rightIcon: {
    width: iconSize,
    height: iconSize,
  },
  rightIconArea: {
    position: 'absolute',
    right: horizontalPadding,
    top: 0,
    bottom: 0,
    width: rightIconAreaWidth,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIconButton: {
    width: iconSize,
    height: iconSize,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIconImage: {
    width: iconSizeRight,
    height: iconSizeRight,
  },
  rightIconImagePassword: {
    width: passwordIconSize,
    height: passwordIconSize,
  },
  leftIconArea: {
    position: 'absolute',
    left: horizontalPadding,
    top: 0,
    bottom: 0,
    width: iconSize + spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
    color: colors.text.error,
  },
  errorTextAbsolute: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: inputHeight + spacing.xs,
    color: colors.text.error,
  },
  containerAbsoluteError: {
    marginBottom: 0,
  },
});

export const floatingLabelConstants = {
  placeholderFontSize,
  floatingLabelFontSize,
  floatingLabelTop,
  topPadding,
};

export function getStateStyles(state: InputState, hasError: boolean) {
  const borderColor =
    hasError || state === 'error'
      ? colors.border.error
      : colors.border.default;

  const placeholderColor =
    state === 'error' ? colors.text.error : colors.text.placeholder;

  return {
    borderColor,
    placeholderColor,
  };
}
