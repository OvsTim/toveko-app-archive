import React from 'react';
import type { ChannelPlaceItem } from '@api/types/channel';
import { iconMapPin } from '@assets/icons';
import { ChannelInfoRow } from '../ChannelInfoRow';

export interface PlaceItemProps {
  item: ChannelPlaceItem;
}

export function PlaceItem({ item }: PlaceItemProps) {
  const title = item.nameReal || item.nameClient;
  return (
    <ChannelInfoRow icon={iconMapPin} title={title} subtitle={item.address} />
  );
}
