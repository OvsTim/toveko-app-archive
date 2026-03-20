import { StyleSheet } from 'react-native';
import { colors, neutral, radius, spacing, typography } from '../../types/theme';

const SHARE_COLUMN_WIDTH = 32; // touchable column width (icon 24 + vertical padding)

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: neutral[100],
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 40 + 16 + 8 + 16,
  },
  reportWrapper: {
    flexDirection: 'column',
    gap: 4,
    alignSelf: 'stretch',
  },
  reportCardRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 0,
    alignSelf: 'stretch',
  },
  reportCardWrap: {
    flex: 1,
    minWidth: 0,
  },
  fileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    shadowColor: '#171717',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 0,
    elevation: 2,
  },
  fileCardContent: {
    flexDirection: 'column',
    gap: 8,
    position: 'relative',
  },
  fileMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    gap: 4,
  },
  fileIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 9999,
    backgroundColor: neutral[800],
    justifyContent: 'center',
    alignItems: 'center',
  },
  fileIconImage: {
    width: 24,
    height: 24,
  },
  fileText: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: 4,
  },
  fileTitle: {
    fontFamily: typography.fontFamily.default,
    fontWeight: typography.fontWeight.regular,
    fontSize: 13,
    lineHeight: 20, // Body/Secondary in figma export
    color: colors.text.primary,
  },
  fileCaption: {
    fontFamily: typography.fontFamily.default,
    fontWeight: typography.fontWeight.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.text.teritary,
  },
  fileTimeRow: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  fileTime: {
    fontFamily: typography.fontFamily.default,
    fontWeight: typography.fontWeight.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.text.teritary,
  },
  shareTouchable: {
    width: SHARE_COLUMN_WIDTH,
    // Keep vertical padding for a comfortable touch target.
    // Align icon to the right edge so the icon's right edge matches the expected 16px inset.
    paddingVertical: 4,
    paddingHorizontal: 0,
    alignItems: 'flex-end',
    alignSelf: 'flex-end',
    justifyContent: 'center',
  },
  shareIcon: {
    width: 24,
    height: 24,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 0,
    alignSelf: 'stretch',
  },
  buttonsWrap: {
    flex: 1,
    minWidth: 0,
  },
  shareSpacer: {
    width: SHARE_COLUMN_WIDTH,
  },
  downloadButtonFull: {
    height: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(38, 38, 38, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 0,
    position: 'relative',
  },
  downloadButtonDisabled: {
    opacity: 0.6,
  },
  downloadButtonText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 14,
    lineHeight: 18,
    color: '#FFFFFF',
  },
  downloadButtonArrow: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 8,
    height: 8,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing['4x'],
  },
  modalCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#FFFFFF',
    borderRadius: radius.xl,
    padding: spacing['5x'],
  },
  modalBody: {
    fontSize: typography.fontSize.md,
    lineHeight: typography.lineHeight.md,
    color: colors.text.secondary,
    marginBottom: spacing['4x'],
  },
  modalButton: {
    alignSelf: 'flex-end',
  },
  bottomAlertWrap: {
    position: 'absolute',
    left: 16,
    right: 16,
  },
  bottomAlert: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  bottomAlertIconWrap: {
    width: 16,
    height: 16,
    paddingTop: 2,
  },
  bottomAlertIcon: {
    width: 16,
    height: 16,
    tintColor: neutral[500],
  },
  bottomAlertText: {
    flex: 1,
    fontFamily: typography.fontFamily.default,
    fontWeight: typography.fontWeight.regular,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.5,
    color: neutral[500],
  },
});

