import { routePushChannelId } from './routePushChannel';
import type { QueryClient } from '@tanstack/react-query';

jest.mock('@api', () => ({
  channelsList: jest.fn(),
}));

jest.mock('@query', () => ({
  queryKeys: {
    channels: {
      all: ['channels'],
    },
  },
}));

describe('routePushChannelId', () => {
  type QueryClientStub = Pick<QueryClient, 'fetchQuery'>;
  const navigateReview = jest.fn();
  const navigateReporting = jest.fn();

  const makeQueryClient = (freshData: unknown, reject = false): QueryClientStub => ({
    fetchQuery: jest.fn().mockImplementation(async ({ queryKey }: { queryKey: readonly string[] }) => {
      expect(queryKey).toEqual(['channels']);
      if (reject) {
        throw new Error('fetch failed');
      }
      return freshData;
    }),
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('routes review channels (type 1) to ChannelDetail', async () => {
    const queryClient = makeQueryClient([{ id: 10, channelType: 1, unreadCount: 4 }]);

    await routePushChannelId('10', queryClient as QueryClient, navigateReview, navigateReporting);

    expect(queryClient.fetchQuery).toHaveBeenCalledTimes(1);
    expect(navigateReview).toHaveBeenCalledWith('10', 4);
    expect(navigateReporting).not.toHaveBeenCalled();
  });

  it('routes reporting channels (type 3) to ReportsChannelDetail', async () => {
    const queryClient = makeQueryClient([{ id: 44, channelType: 3 }]);

    await routePushChannelId('44', queryClient as QueryClient, navigateReview, navigateReporting);

    expect(queryClient.fetchQuery).toHaveBeenCalledTimes(1);
    expect(navigateReporting).toHaveBeenCalledWith('44');
    expect(navigateReview).not.toHaveBeenCalled();
  });

  it('does not navigate when channel is missing after refresh', async () => {
    const queryClient = makeQueryClient([{ id: 99, channelType: 1 }]);

    await routePushChannelId('100', queryClient as QueryClient, navigateReview, navigateReporting);

    expect(queryClient.fetchQuery).toHaveBeenCalledTimes(1);
    expect(navigateReview).not.toHaveBeenCalled();
    expect(navigateReporting).not.toHaveBeenCalled();
  });

  it('does not navigate when refresh fails', async () => {
    const queryClient = makeQueryClient([], true);

    await routePushChannelId('10', queryClient as QueryClient, navigateReview, navigateReporting);

    expect(queryClient.fetchQuery).toHaveBeenCalledTimes(1);
    expect(navigateReview).not.toHaveBeenCalled();
    expect(navigateReporting).not.toHaveBeenCalled();
  });
});
