import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { deviceGet, deviceSave, deviceUpdate, deviceDelete } from '@api';
import { authStore } from '@stores';
import { queryKeys } from '../keys';

export function useDevice(deviceId: number) {
  return useQuery({
    queryKey: queryKeys.devices.one(deviceId),
    queryFn: () => deviceGet(deviceId),
    enabled: authStore.isAuthenticated && deviceId > 0,
  });
}

export function useDeviceSave() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ platform, pushToken }: { platform: string; pushToken: string }) =>
      deviceSave(platform, pushToken),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.devices.all });
    },
  });
}

export function useDeviceUpdate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      deviceId,
      platform,
      pushToken,
    }: {
      deviceId: number;
      platform: string;
      pushToken: string;
    }) => deviceUpdate(deviceId, platform, pushToken),
    onSuccess: (_, { deviceId }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.devices.one(deviceId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.devices.all });
    },
  });
}

export function useDeviceDelete() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (deviceId: number) => deviceDelete(deviceId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.devices.all });
    },
  });
}
