import { StyleSheet } from 'react-native';
import { colors, neutral, typography } from '../../types/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.bg,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  listItemWrap: {
    alignSelf: 'stretch',
    flex: 1,
  },
  loadingCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorMessage: {
    textAlign: 'center',
    marginBottom: 12,
  },
  retryLink: {
    textDecorationLine: 'underline',
  },
  stickyPillWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1,
  },
  datePill: {
    alignSelf: 'center',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 9999,
    overflow: 'hidden',
  },
  datePillText: {
    fontSize: 11,
    fontFamily: typography.fontFamily.medium,
    color: neutral[500],
  },
  sectionHeaderSpacer: {
    width: '100%',
    paddingVertical: 8,
    alignItems: 'center',
  },
});
