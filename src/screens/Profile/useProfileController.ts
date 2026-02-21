import { useState, useCallback, useMemo } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useUserInfo } from '@query';
import { authStore } from '@stores';
import { resetRootToAuth } from '@navigation';

export interface ProfileData {
  login: string;
  accountId: string;
  clientId: string;
}

export interface ProfileController {
  profile: ProfileData;
  profileLoading: boolean;
  profileError: Error | null;
  refetchProfile: () => void;
  isLogoutModalVisible: boolean;
  showLogoutModal: () => void;
  hideLogoutModal: () => void;
  confirmLogout: () => void;
  onLogoutPress: () => void;
}

function mapUserInfoToProfile(user: { login?: string; id: string; clientId?: string }): ProfileData {
  const accountId = authStore.accountId;
  const login = user.login?.trim();
  const clientId = user.clientId != null ? String(user.clientId).trim() : '';
  return {
    login: login !== undefined && login !== '' ? login : '—',
    accountId: accountId != null ? String(accountId) : '—',
    clientId: clientId !== '' ? clientId : '—',
  };
}

export function useProfileController(): ProfileController {
  const queryClient = useQueryClient();
  const { data: user, isLoading, error, refetch } = useUserInfo();
  const [isLogoutModalVisible, setLogoutModalVisible] = useState(false);

  const profile = useMemo(() => {
    if (user) return mapUserInfoToProfile(user);
    return {
      login: '—',
      accountId: authStore.accountId != null ? String(authStore.accountId) : '—',
      clientId: '—',
    };
  }, [user]);

  const refetchProfile = useCallback(() => refetch(), [refetch]);

  const showLogoutModal = useCallback(() => setLogoutModalVisible(true), []);
  const hideLogoutModal = useCallback(() => setLogoutModalVisible(false), []);

  const confirmLogout = useCallback(() => {
    setLogoutModalVisible(false);
    authStore.logout();
    queryClient.clear();
    setTimeout(() => resetRootToAuth(), 0);
  }, [queryClient]);

  const onLogoutPress = useCallback(() => {
    showLogoutModal();
  }, [showLogoutModal]);

  return {
    profile,
    profileLoading: isLoading,
    profileError: error ?? null,
    refetchProfile,
    isLogoutModalVisible,
    showLogoutModal,
    hideLogoutModal,
    confirmLogout,
    onLogoutPress,
  };
}
