import { useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { authStore } from '@stores';
import { deviceDelete } from '@api';
import { resetRootToAuth } from '@navigation';

export interface DeleteAccountController {
  isConfirmModalVisible: boolean;
  onDeleteAccountPress: () => void;
  onCancelConfirm: () => void;
  onConfirmDelete: () => void;
}

export function useDeleteAccountController(): DeleteAccountController {
  const queryClient = useQueryClient();
  const [isConfirmModalVisible, setConfirmModalVisible] = useState(false);

  const onDeleteAccountPress = useCallback(() => {
    setConfirmModalVisible(true);
  }, []);

  const onCancelConfirm = useCallback(() => {
    setConfirmModalVisible(false);
  }, []);

  const onConfirmDelete = useCallback(() => {
    setConfirmModalVisible(false);
    const deviceId = authStore.deviceId;
    const doLogout = () => {
      authStore.logout();
      queryClient.clear();
      setTimeout(() => resetRootToAuth(), 0);
    };
    if (deviceId != null) {
      deviceDelete(deviceId).finally(doLogout);
    } else {
      doLogout();
    }
  }, [queryClient]);

  return {
    isConfirmModalVisible,
    onDeleteAccountPress,
    onCancelConfirm,
    onConfirmDelete,
  };
}
