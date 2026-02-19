import React, { createContext, useContext } from 'react';
import type { ChannelInfoController } from './useChannelInfoController';

const ChannelInfoContext = createContext<ChannelInfoController | null>(null);

export function ChannelInfoProvider({
  value,
  children,
}: {
  value: ChannelInfoController;
  children: React.ReactNode;
}) {
  return (
    <ChannelInfoContext.Provider value={value}>
      {children}
    </ChannelInfoContext.Provider>
  );
}

export function useChannelInfoData(): ChannelInfoController {
  const ctx = useContext(ChannelInfoContext);
  if (!ctx) throw new Error('useChannelInfoData must be used within ChannelInfoProvider');
  return ctx;
}
