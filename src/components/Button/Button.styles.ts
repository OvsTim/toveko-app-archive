import { StyleSheet } from 'react-native';
import { colors, neutral, radius, spacing, typography } from '../../types/theme';

const buttonHeight = 48;
const horizontalPadding = spacing.lg;

export const styles = StyleSheet.create({
  base: {
    height: buttonHeight,
    paddingHorizontal: horizontalPadding,
    borderRadius: radius.l,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 120,
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.6,
  },
  disabledPrimary: {
    backgroundColor: colors.background.buttonDisabled,
  },
  text: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.lineHeight.md,
  },
});

export const variantStyles = StyleSheet.create({
  primary: {
    backgroundColor: colors.background.button,
  },
  secondary: {
    backgroundColor: neutral[800],
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.border.default,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
});

export const variantTextStyles = StyleSheet.create({
  primary: { color: colors.text.inverse },
  secondary: { color: colors.text.inverse },
  outline: { color: colors.text.primary },
  ghost: { color: colors.text.primary },
});
