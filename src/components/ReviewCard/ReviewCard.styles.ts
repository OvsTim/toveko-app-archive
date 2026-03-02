/** Figma 9855-46990: Text box – card only. padding 8x10, 12px radius, shadow; Content column gap 8; Top gap 4; Info gap 2. */
import { StyleSheet } from 'react-native';
import { typography } from '../../types/theme';

export const styles = StyleSheet.create({
  card: {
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
  content: {
    flexDirection: 'column',
    gap: 8,
    position: 'relative',
  },
  textBlock: {
    flexDirection: 'column',
    gap: 8,
  },
  top: {
    flexDirection: 'column',
    gap: 4,
  },
  titleRow: {
    flexDirection: 'column',
    gap: 1,
  },
  title: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 13,
    lineHeight: 16,
    color: '#0A0A0A',
  },
  rating: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 13,
    lineHeight: 16,
    color: '#0A0A0A',
  },
  sourceDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sourceDateText: {
    fontFamily: typography.fontFamily.default,
    fontWeight: typography.fontWeight.regular,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.009,
    color: '#262626',
  },
  sourceDateProvider: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.009,
    color: '#262626',
  },
  info: {
    flexDirection: 'column',
    gap: 2,
  },
  place: {
    fontFamily: typography.fontFamily.default,
    fontWeight: '400' as const,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: -0.022,
    color: '#262626',
  },
  placeTitle: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: -0.022,
    color: '#262626',
  },
  labelValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  label: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 13,
    lineHeight: 16,
    color: '#262626',
  },
  value: {
    fontFamily: typography.fontFamily.default,
    fontWeight: typography.fontWeight.regular,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.009,
    color: '#262626',
  },
  reviewBody: {
    fontFamily: typography.fontFamily.default,
    fontWeight: typography.fontWeight.regular,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.009,
    color: '#262626',
  },
  timeRow: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  time: {
    fontFamily: typography.fontFamily.default,
    fontWeight: typography.fontWeight.regular,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.009,
    color: '#A3A3A3',
  },
});
