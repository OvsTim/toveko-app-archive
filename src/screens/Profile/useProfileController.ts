import { useState, useCallback } from 'react';
import { authStore } from '@stores';

export interface ProfileData {
  login: string;
  accountId: string;
  clientId: string;
}

export interface ProfileController {
  profile: ProfileData;
  isLogoutModalVisible: boolean;
  showLogoutModal: () => void;
  hideLogoutModal: () => void;
  confirmLogout: () => void;
  onLogoutPress: () => void;
}

function getProfile(): ProfileData {
  const accountId = authStore.accountId;
  return {
    login: 'user@example.com',
    accountId: accountId != null ? String(accountId) : '—',
    clientId: '20',
  };
}

export function useProfileController(): ProfileController {
  const [isLogoutModalVisible, setLogoutModalVisible] = useState(false);

  const profile = getProfile();

  const showLogoutModal = useCallback(() => {
    setLogoutModalVisible(true);
  }, []);

  const hideLogoutModal = useCallback(() => {
    setLogoutModalVisible(false);
  }, []);

  const confirmLogout = useCallback(() => {
    setLogoutModalVisible(false);
    authStore.logout();
  }, []);

  const onLogoutPress = useCallback(() => {
    showLogoutModal();
  }, [showLogoutModal]);

  return {
    profile,
    isLogoutModalVisible,
    showLogoutModal,
    hideLogoutModal,
    confirmLogout,
    onLogoutPress,
  };
}
