import { StyleSheet } from 'react-native';
import { colors, typography } from '../../types/theme';

export const styles = StyleSheet.create({
  base: {
    fontFamily: typography.fontFamily.default,
    color: colors.text.primary,
  },
});

/** Figma: Body, Label, Heading, Caption. */
export const variantStyles = StyleSheet.create({
  body: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.lineHeight.md,
  },
  caption: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.lineHeight.xs,
    color: colors.text.secondary,
  },
  label: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.lineHeight.md,
    color: colors.text.primary,
  },
  title: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.lineHeight.lg,
  },
  heading: {
    fontSize: typography.fontSize["2xl"],
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.lineHeight["2xl"],
  },
});
