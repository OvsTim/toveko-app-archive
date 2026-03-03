import { StyleSheet } from 'react-native';
import { neutral, spacing, radius, typography, colors } from '../../types/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.bg,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing['4x'],
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing['3x'],
    paddingHorizontal: 0,
  },
  rowLabel: {
    fontSize: typography.fontSize.md,
    lineHeight: typography.lineHeight.md,
    color: colors.text.primary,
  },
  rowValue: {
    fontSize: typography.fontSize.md,
    lineHeight: typography.lineHeight.md,
    color: colors.text.secondary,
    flex: 1,
    textAlign: 'right',
    marginLeft: spacing['2x'],
  },
  divider: {
    height: 1,
    backgroundColor: neutral[200],
  },
  logoutWrap: {
    padding: spacing['4x'],
    paddingBottom: spacing['6x'],
    gap: spacing['5x'], // 20px
  },
  deleteAccountRow: {
    borderBottomWidth: 1,
    borderColor: neutral[200],
    paddingVertical: spacing['3x'],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deleteAccountLabel: {
    color: colors.text.primary,
  },
  deleteAccountChevron: {
    width: 20,
    height: 20,
    transform: [{ rotate: '180deg' }],
    tintColor: colors.text.primary,
  },
  logoutActionWrap: {
    gap: spacing['1.5x'], // 6px
  },
  logoutButton: {
    backgroundColor: '#F5F5F5',
    borderRadius: radius.l,
    paddingVertical: spacing['3x'],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0,
  },
  logoutButtonText: {
    fontSize: typography.fontSize.md,
    fontFamily: typography.fontFamily.medium,
    color: '#0A0A0A',
  },
  logoutHelperText: {
    color: '#A3A3A3',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing['4x'],
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.xl,
    padding: spacing['5x'],
  },
  modalTitle: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.medium,
    color: neutral[950],
    marginBottom: spacing['2x'],
  },
  modalBody: {
    fontSize: typography.fontSize.md,
    lineHeight: typography.lineHeight.md,
    color: colors.text.secondary,
    marginBottom: spacing['5x'],
  },
  modalButtons: {
    flexDirection: 'row',
    gap: spacing['2x'],
  },
  modalButtonCancel: {
    flex: 1,
    backgroundColor: colors.border.default,
    borderColor: colors.border.default,
  },
  modalButtonConfirm: {
    flex: 1,
  },
});
