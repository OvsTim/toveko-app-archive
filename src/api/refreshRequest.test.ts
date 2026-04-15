jest.mock('axios', () => {
  const post = jest.fn();

  // In `src/api/client.ts`, the axios instance is also called directly: `apiClient(originalConfig)`.
  const instanceFn = jest.fn(() => Promise.resolve({ status: 200, data: {} }));

  let responseOnRejected: ((error: unknown) => Promise<unknown>) | null = null;

  const instance = Object.assign(instanceFn, {
    post,
    interceptors: {
      request: {
        use: jest.fn(),
      },
      response: {
        use: jest.fn((_, onRejected) => {
          responseOnRejected = onRejected as typeof responseOnRejected;
        }),
      },
    },
  });

  const create = jest.fn(() => instance);

  return {
    __esModule: true,
    default: { create },
    __getResponseOnRejected: () => responseOnRejected,
    __getInstance: () => instance,
  };
});

jest.mock('@stores', () => {
  const authStore = {
    isAuthenticated: false,
    accessToken: 'old-access' as string | null,
    firebaseToken: null,
    refreshKey: 'old-refresh' as string | null,
    accountId: 123 as number | null,
    deviceId: null,
    hydrationPromise: Promise.resolve(),
    setAccessToken: jest.fn((value: string | null) => {
      authStore.accessToken = value;
    }),
    setFirebaseToken: jest.fn(),
    setRefreshKey: jest.fn((value: string | null) => {
      authStore.refreshKey = value;
    }),
    setAccountId: jest.fn((value: number | null) => {
      authStore.accountId = value;
    }),
    setDeviceId: jest.fn(),
    logout: jest.fn(),
    setAuthenticated: jest.fn(),
  };

  return {
    __esModule: true,
    authStore,
  };
});

jest.mock('react-native-config', () => ({
  __esModule: true,
  default: {
    API_URL: 'https://app.toweco.ru/api/v1/app',
    APP_ENV: 'production',
  },
}));

import type { RefreshResponse } from '@api';
import { refresh } from '@api';
import { authStore } from '@stores';

const axiosMock = require('axios');
const getInstance = axiosMock.__getInstance as () => any;
const getResponseOnRejected = axiosMock.__getResponseOnRejected as () => ((
  error: unknown,
) => Promise<unknown>) | null;

const refreshResponse: RefreshResponse = {
  token: {
    refreshKey: 'new-refresh',
    refreshKeyExpires: 111,
    accessKey: 'new-access',
    accessKeyExpires: 222,
    id: 999,
  },
};

describe('refresh request contract', () => {
  const instance = getInstance();

  beforeEach(() => {
    instance.post.mockReset();
    instance.mockClear();
    authStore.isAuthenticated = true;
    authStore.accessToken = 'old-access';
    authStore.refreshKey = 'old-refresh';
    authStore.accountId = 123;
    authStore.logout.mockClear();
    authStore.setAccessToken.mockClear();
    authStore.setRefreshKey.mockClear();
    authStore.setAccountId.mockClear();

    // Reset mock axios response for each test.
    instance.post.mockResolvedValue({ data: refreshResponse });
    instance.mockResolvedValue({ status: 200, data: {} });
  });

  it('explicit refresh() omits Authorization and X-Account-Id headers', async () => {
    await refresh('old-refresh');

    // Expected call: apiClient.post('/refresh', { refreshKey }, config)
    const [, body, config] = instance.post.mock.calls[0];
    expect(body).toEqual({ refreshKey: 'old-refresh' });
    expect(config?._isRefreshRequest).toBe(true);
    expect(config?.headers).toBeUndefined();
  });

  it('interceptor refresh-and-retry omits Authorization and X-Account-Id headers', async () => {
    const onRejected = getResponseOnRejected();
    if (!onRejected) throw new Error('Missing response interceptor onRejected handler');

    const originalConfig: any = { headers: {}, _isRefreshRequest: false };
    const error = { response: { status: 401, data: {} }, config: originalConfig };

    await onRejected(error);

    const [, , refreshConfig] = instance.post.mock.calls[0];
    expect(refreshConfig?._isRefreshRequest).toBe(true);
    expect(refreshConfig?.headers).toBeUndefined();

    // Retry request still sets auth headers on the ORIGINAL failing request.
    expect(originalConfig.headers.Authorization).toBe(`Bearer ${refreshResponse.token.accessKey}`);
    expect(originalConfig.headers['X-Account-Id']).toBe(String(refreshResponse.token.id));
  });

  it('interceptor refresh-and-retry works for 500 parse failed + unauthorized body', async () => {
    const onRejected = getResponseOnRejected();
    if (!onRejected) throw new Error('Missing response interceptor onRejected handler');

    const originalConfig: any = { headers: {}, _isRefreshRequest: false };
    const error = {
      response: { status: 500, data: { cause: 'parse failed', error: 'unauthorized' } },
      config: originalConfig,
    };

    await onRejected(error);

    const [, body, refreshConfig] = instance.post.mock.calls[0];
    expect(body).toEqual({ refreshKey: 'old-refresh' });
    expect(refreshConfig?._isRefreshRequest).toBe(true);
    expect(originalConfig.headers.Authorization).toBe(`Bearer ${refreshResponse.token.accessKey}`);
    expect(originalConfig.headers['X-Account-Id']).toBe(String(refreshResponse.token.id));
  });

  it('interceptor refresh-and-retry works for 500 parse failed + unathorized typo body', async () => {
    const onRejected = getResponseOnRejected();
    if (!onRejected) throw new Error('Missing response interceptor onRejected handler');

    const originalConfig: any = { headers: {}, _isRefreshRequest: false };
    const error = {
      response: { status: 500, data: { cause: ' parse failed ', error: ' UNATHORIZED ' } },
      config: originalConfig,
    };

    await onRejected(error);

    const [, body, refreshConfig] = instance.post.mock.calls[0];
    expect(body).toEqual({ refreshKey: 'old-refresh' });
    expect(refreshConfig?._isRefreshRequest).toBe(true);
    expect(originalConfig.headers.Authorization).toBe(`Bearer ${refreshResponse.token.accessKey}`);
    expect(originalConfig.headers['X-Account-Id']).toBe(String(refreshResponse.token.id));
  });

  it('interceptor does not refresh for non-matching 500 body', async () => {
    const onRejected = getResponseOnRejected();
    if (!onRejected) throw new Error('Missing response interceptor onRejected handler');

    const originalConfig: any = { headers: {}, _isRefreshRequest: false };
    const error = {
      response: { status: 500, data: { cause: 'internal error', error: 'unauthorized' } },
      config: originalConfig,
    };

    await expect(onRejected(error)).rejects.toBe(error);
    expect(instance.post).not.toHaveBeenCalled();
  });

  it('interceptor does one-shot refresh for opted-in first 500', async () => {
    const onRejected = getResponseOnRejected();
    if (!onRejected) throw new Error('Missing response interceptor onRejected handler');

    const originalConfig: any = {
      headers: {},
      _isRefreshRequest: false,
      _allowSingleRefreshOn500: true,
    };
    const error = {
      response: { status: 500, data: { cause: 'internal error', error: 'server down' } },
      config: originalConfig,
    };

    await onRejected(error);

    const [, body, refreshConfig] = instance.post.mock.calls[0];
    expect(body).toEqual({ refreshKey: 'old-refresh' });
    expect(refreshConfig?._isRefreshRequest).toBe(true);
    expect(originalConfig._singleRefreshOn500Used).toBe(true);
  });

  it('interceptor does not re-refresh after one-shot 500 was already used', async () => {
    const onRejected = getResponseOnRejected();
    if (!onRejected) throw new Error('Missing response interceptor onRejected handler');

    const originalConfig: any = {
      headers: {},
      _isRefreshRequest: false,
      _allowSingleRefreshOn500: true,
      _singleRefreshOn500Used: true,
    };
    const error = {
      response: { status: 500, data: { cause: 'internal error', error: 'server down' } },
      config: originalConfig,
    };

    await expect(onRejected(error)).rejects.toBe(error);
    expect(instance.post).not.toHaveBeenCalled();
  });

  it('retry forces new Authorization when original request had old token header', async () => {
    const onRejected = getResponseOnRejected();
    if (!onRejected) throw new Error('Missing response interceptor onRejected handler');

    const originalConfig: any = {
      headers: { Authorization: 'Bearer stale-token', 'X-Account-Id': '111' },
      _isRefreshRequest: false,
    };
    const error = {
      response: { status: 500, data: { cause: 'parse failed', error: 'unauthorized' } },
      config: originalConfig,
    };

    await onRejected(error);

    expect(originalConfig.headers.Authorization).toBe(`Bearer ${refreshResponse.token.accessKey}`);
    expect(originalConfig.headers['X-Account-Id']).toBe(String(refreshResponse.token.id));
  });

  it('forces auth reset when refresh endpoint returns 401', async () => {
    const onRejected = getResponseOnRejected();
    if (!onRejected) throw new Error('Missing response interceptor onRejected handler');

    const originalConfig: any = { headers: {}, _isRefreshRequest: false };
    const originalError = { response: { status: 401, data: {} }, config: originalConfig };
    const refreshError = { response: { status: 401, data: {} } };
    instance.post.mockRejectedValueOnce(refreshError);

    await expect(onRejected(originalError)).rejects.toBe(originalError);
    expect(authStore.logout).toHaveBeenCalledTimes(1);
  });

  it('forces auth reset when refresh response payload is invalid', async () => {
    const onRejected = getResponseOnRejected();
    if (!onRejected) throw new Error('Missing response interceptor onRejected handler');

    const originalConfig: any = { headers: {}, _isRefreshRequest: false };
    const originalError = { response: { status: 401, data: {} }, config: originalConfig };
    instance.post.mockResolvedValueOnce({ data: { token: { accessKey: 123 } } });

    await expect(onRejected(originalError)).rejects.toBe(originalError);
    expect(authStore.logout).toHaveBeenCalledTimes(1);
    expect(authStore.setAccessToken).not.toHaveBeenCalled();
    expect(authStore.setRefreshKey).not.toHaveBeenCalled();
    expect(authStore.setAccountId).not.toHaveBeenCalled();
  });

  it('forces auth reset when auth failure occurs without refresh key', async () => {
    const onRejected = getResponseOnRejected();
    if (!onRejected) throw new Error('Missing response interceptor onRejected handler');

    authStore.refreshKey = null;
    const originalConfig: any = { headers: {}, _isRefreshRequest: false };
    const originalError = { response: { status: 401, data: {} }, config: originalConfig };

    await expect(onRejected(originalError)).rejects.toBe(originalError);
    expect(instance.post).not.toHaveBeenCalled();
    expect(authStore.logout).toHaveBeenCalledTimes(1);
  });
});

