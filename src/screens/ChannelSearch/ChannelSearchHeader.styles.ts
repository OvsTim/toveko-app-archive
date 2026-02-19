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
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  searchInputWrap: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    paddingHorizontal: spacing['2x'],
    paddingVertical: spacing['1.5x'],
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: neutral[200],
    borderRadius: radius.l,
  },
  searchIcon: {
    width: 16,
    height: 16,
    marginRight: spacing['2x'],
  },
  closeIcon: {
    width: 24,
    height: 24,
    marginRight: spacing['0.5x'],
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    padding: 0,
    fontFamily: typography.fontFamily.default,
    fontSize: 14,
    color: '#0A0A0A',
  },
  clearButton: {
    padding: 0,
    marginLeft: spacing.x,
  },
  cancelButton: {
    minWidth: 0,
    flexShrink: 0,
    height: 40,
    paddingVertical: 0,
    paddingHorizontal: spacing['2x'],
  },
});
