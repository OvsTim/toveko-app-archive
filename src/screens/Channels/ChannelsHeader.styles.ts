import { StyleSheet } from 'react-native';
import { neutral, spacing, radius, typography } from '../../types/theme';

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
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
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
    fontSize: 20,
    lineHeight: 24,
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
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  searchAnimatedWrap: {
    overflow: 'hidden',
  },
  searchInputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 36,
    paddingHorizontal: spacing['2x'],
    paddingVertical: spacing['1.5x'],
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: neutral[200],
    borderRadius: radius.l,
  },
  searchIcon: {
    width: 15,
    height: 15,
    marginRight: spacing['1.5x'],
  },
  searchInput: {
    flex: 1,
    padding: 0,
    fontFamily: typography.fontFamily.default,
    fontSize: 14,
    color: '#0A0A0A',
  },
  searchPlaceholder: {
    flex: 1,
    fontFamily: typography.fontFamily.default,
    fontSize: 14,
    color: neutral[400],
  },
  clearButton: {
    padding: 4,
  },
  cancelButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
});
