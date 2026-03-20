/** Figma 9839-2096 (channelType 1), 9855-47001 (channelType 2): back + title block + avatar row. */
import { StyleSheet } from 'react-native';
import { neutral, spacing, typography } from '../../types/theme';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: neutral[100],
    paddingTop: spacing['2x'],
    paddingBottom: spacing['1.5x'],
    paddingHorizontal: spacing['2x'],
    shadowColor: neutral[900],
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 0,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: spacing['2x'],
  },
  backWrap: {
    width: 32,
    height: 32,
    marginRight: spacing['2x'],
    justifyContent: 'center',
    alignItems: 'center',
  },
  backImage: {
    width: 32,
    height: 32,
  },
  titleBlock: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    paddingVertical: 0,
    paddingRight: spacing['3x'],
  },
  title: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.medium,
    lineHeight: 20,
    color: '#1C1B20',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 18,
    color: '#8E8E93',
    textAlign: 'center',
    marginTop: 2,
  },
  avatarWrap: {
    width: 32,
    height: 32,
  },
  avatarPressable: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
