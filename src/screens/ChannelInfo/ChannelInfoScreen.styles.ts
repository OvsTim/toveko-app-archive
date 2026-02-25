/** Shared row layout: Figma 9971-29555 (User), 9831-2215 (Place). */
import { StyleSheet } from 'react-native';
import { neutral, spacing, typography } from '../../types/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  singleTabContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  tabScreen: {
    backgroundColor: '#FFFFFF',
  },
  listContent: {
    paddingVertical: spacing.x,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingLeft: spacing['4x'],
    minHeight: 52,
  },
  avatarWrap: {
    paddingVertical: 6,
  },
  avatarBackdrop: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarIcon: {
    width: 20,
    height: 20,
  },
  /** Figma 9831-2213: divider 0.5px #E5E5E5 under each row. */
  messageBlock: {
    flex: 1,
    paddingVertical: 6,
    paddingRight: spacing['4x'],
    paddingLeft: spacing.x,
    borderBottomWidth: 0.5,
    borderBottomColor: neutral[200],
    justifyContent: 'center',
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: typography.fontWeight.medium,
    lineHeight: 18,
    color: neutral[950],
  },
  rowSub: {
    fontSize: 13,
    fontWeight: typography.fontWeight.regular,
    lineHeight: 20,
    color: neutral[400],
    marginTop: 2,
  },
});
