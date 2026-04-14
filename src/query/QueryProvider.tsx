import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Query } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { queryClient } from './queryClient';

const asyncStoragePersister = createAsyncStoragePersister({
  storage: AsyncStorage,
  throttleTime: 1000,
});

const PERSIST_BUSTER = 'v2-exclude-reviews';

function shouldDehydrateQueryForAsyncStorage(query: Query): boolean {
  if (query.state.status !== 'success') {
    return false;
  }
  if (query.queryKey[0] === 'reviews') {
    return false;
  }
  return true;
}

export function QueryProvider({ children }: { children: React.ReactNode }) {
  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister: asyncStoragePersister,
        buster: PERSIST_BUSTER,
        dehydrateOptions: {
          shouldDehydrateQuery: shouldDehydrateQueryForAsyncStorage,
        },
      }}
    >
      {children}
    </PersistQueryClientProvider>
  );
}
