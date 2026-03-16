import { makeAutoObservable } from 'mobx';
import { makePersistable } from 'mobx-persist-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PERSIST_NAME = 'AuthStore';
const PERSIST_PROPERTIES: (
  | 'isAuthenticated'
  | 'accessToken'
  | 'firebaseToken'
  | 'refreshKey'
  | 'accountId'
  | 'deviceId'
)[] = [
  'isAuthenticated',
  'accessToken',
  'firebaseToken',
  'refreshKey',
  'accountId',
  'deviceId',
];

export class AuthStore {
  isAuthenticated = false;
  accessToken: string | null = null;
  firebaseToken: string | null = null;
  refreshKey: string | null = null;
  accountId: number | null = null;
  deviceId: number | null = null;

  /** Await before reading; used for auth gate. */
  readonly hydrationPromise: Promise<void>;

  constructor() {
    makeAutoObservable(this);
    this.hydrationPromise = makePersistable(this, {
      name: PERSIST_NAME,
      properties: PERSIST_PROPERTIES,
      storage: AsyncStorage,
    }).then(() => {
      this.reconcileAfterHydration();
      return undefined;
    });
  }

  /**
   * Ensures auth state is consistent after restore from storage.
   * Persisted data can be stale or partial (e.g. isAuthenticated true but no tokens);
   * treat that as logged out so the user sees Auth screen instead of broken Channels.
   */
  private reconcileAfterHydration(): void {
    if (
      this.isAuthenticated &&
      this.accessToken == null &&
      this.refreshKey == null
    ) {
      this.logout();
    }
  }

  setAuthenticated(value: boolean): void {
    this.isAuthenticated = value;
  }

  setAccessToken(token: string | null): void {
    this.accessToken = token;
  }

  setFirebaseToken(token: string | null): void {
    this.firebaseToken = token;
  }

  setRefreshKey(value: string | null): void {
    this.refreshKey = value;
  }

  setAccountId(value: number | null): void {
    this.accountId = value;
  }

  setDeviceId(value: number | null): void {
    this.deviceId = value;
  }

  logout(): void {
    this.isAuthenticated = false;
    this.accessToken = null;
    this.refreshKey = null;
    this.accountId = null;
    this.deviceId = null;
  }
}

export const authStore = new AuthStore();
