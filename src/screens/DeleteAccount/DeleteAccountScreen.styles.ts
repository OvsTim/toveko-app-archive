import { StyleSheet } from 'react-native';
import { colors, neutral, spacing, typography } from '../../types/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.bg,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing['4x'],
    paddingTop: spacing['5x'],
    justifyContent: 'space-between',
    paddingBottom: spacing['10x'],
  },
  textWrap: {
    gap: spacing['3x'],
  },
  middleBlock: {
    gap: spacing.x,
  },
  bulletList: {
    gap: spacing['0.5x'],
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginLeft: spacing.x,
  },
  bodyText: {
    color: colors.text.primary,
    fontSize: 13,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  bulletText: {
    flex: 1,
  },
  bulletDot: {
    marginRight: spacing['0.5x'],
  },
  deleteButton: {
    backgroundColor: '#F5F5F5',
    borderWidth: 0,
  },
  deleteButtonText: {
    color: '#DC2626',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.16)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing['4x'],
  },
  modalCard: {
    width: '100%',
    maxWidth: 280,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F5F5F5',
    paddingHorizontal: spacing['5x'],
    paddingTop: spacing['4x'],
    paddingBottom: spacing['5x'],
    gap: spacing['4x'],
  },
  modalTitle: {
    color: colors.text.primary,
    fontSize: typography.fontSize.lg,
    lineHeight: 24,
    fontFamily: typography.fontFamily.medium,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: spacing['2x'],
  },
  modalActionButton: {
    flex: 1,
  },
  modalYesButton: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderWidth: 0,
  },
  modalYesButtonText: {
    color: '#DC2626',
    fontSize: 13,
    lineHeight: 18,
  },
  modalNoButton: {
    flex: 1,
    backgroundColor: neutral[800],
  },
  modalNoButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    lineHeight: 18,
  },
});
