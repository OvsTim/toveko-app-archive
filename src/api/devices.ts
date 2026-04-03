import { apiClient } from './client';
import {
  deviceSaveBodySchema,
  deviceSaveResponseSchema,
  deviceGetResponseSchema,
  type DeviceSaveBody,
  type DeviceGetResponse,
} from './types/device';

export async function deviceSave(
  platform: string,
  pushToken: string,
): Promise<number> {
  const body: DeviceSaveBody = deviceSaveBodySchema.parse({ platform, pushToken });
  const { data } = await apiClient.post<unknown>('/device/save', body, {
    validateStatus: (s) => s === 200 || s === 201 || s === 204,
  });
  if (data == null || (typeof data === 'object' && !('deviceID' in data))) {
    return 0;
  }
  const parsed = deviceSaveResponseSchema.safeParse(data);
  return parsed.success ? parsed.data.deviceID : 0;
}

export async function deviceGet(deviceID: number): Promise<DeviceGetResponse['device']> {
  const { data } = await apiClient.get<unknown>(`/device/${deviceID}`);
  const parsed = deviceGetResponseSchema.parse(data);
  return parsed.device;
}

export async function deviceUpdate(
  deviceID: number,
  platform: string,
  pushToken: string,
): Promise<void> {
  const body: DeviceSaveBody = deviceSaveBodySchema.parse({ platform, pushToken });
  await apiClient.put(`/device/${deviceID}`, body, {
    validateStatus: (s) => s === 204,
  });
}

export async function deviceDelete(deviceID: number): Promise<void> {
  await apiClient.delete(`/device/${deviceID}`, {
    validateStatus: (s) => s === 200 || s === 204,
  });
}
