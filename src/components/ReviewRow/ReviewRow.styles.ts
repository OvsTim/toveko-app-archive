/** Figma 9855-46972/7O2WA6: Card = Text box + Button Set, gap 4px. Share icon outside card, aligned with card bottom. */
import { StyleSheet } from 'react-native';
import { colors } from '../../types/theme';

const SHARE_COLUMN_WIDTH = 32; // touchable column width (icon 24 + vertical padding)

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'column',
    gap: 4,
    alignSelf: 'stretch',
    flex: 1,
    paddingBottom: 8,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 0,
    alignSelf: 'stretch',
    flex: 1,
  },
  cardWrap: {
    flex: 1,
    minWidth: 0,
  },
  shareTouchable: {
    width: SHARE_COLUMN_WIDTH,
    // Keep vertical padding for a comfortable touch target.
    // Align icon to the right edge so the icon's right edge matches the expected 16px inset.
    paddingVertical: 4,
    paddingHorizontal: 0,
    alignItems: 'flex-end',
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
    flex: 1,
  },
  buttonsWrap: {
    flex: 1,
    minWidth: 0,
  },
  shareSpacer: {
    width: SHARE_COLUMN_WIDTH,
  },
});
