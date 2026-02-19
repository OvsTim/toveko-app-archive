import React from 'react';
import type { ChannelAccountItem } from '@api/types/channel';
import { iconUser } from '@assets/icons';
import { ChannelInfoRow } from './ChannelInfoRow';

export interface AccountItemProps {
  item: ChannelAccountItem;
}

export function AccountItem({ item }: AccountItemProps) {
  return (
    <ChannelInfoRow
      icon={iconUser}
      title={item.email}
      subtitle={`ID: ${item.idClient}`}
    />
  );
}
