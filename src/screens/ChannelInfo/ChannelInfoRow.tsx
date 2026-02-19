import React from 'react';
import { View, Image, ImageSourcePropType } from 'react-native';
import { Text } from '@components/Text';
import { styles } from './ChannelInfoScreen.styles';

export interface ChannelInfoRowProps {
  icon: ImageSourcePropType;
  title: string;
  subtitle: string;
}

/** Shared row: icon in 40px backdrop + title (Heading/Block) + subtitle (Body/Secondary). Used for accounts and places. */
export function ChannelInfoRow({ icon, title, subtitle }: ChannelInfoRowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.avatarWrap}>
        <View style={styles.avatarBackdrop}>
          <Image source={icon} style={styles.avatarIcon} resizeMode="contain" />
        </View>
      </View>
      <View style={styles.messageBlock}>
        <Text style={styles.rowTitle} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.rowSub} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>
    </View>
  );
}
