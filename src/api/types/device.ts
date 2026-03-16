import { z } from 'zod';

export const deviceSaveBodySchema = z.object({
  platform: z.string(),
  pushToken: z.string(),
});
export type DeviceSaveBody = z.infer<typeof deviceSaveBodySchema>;

export const deviceSaveResponseSchema = z.object({
  deviceID: z.number(),
});
export type DeviceSaveResponse = z.infer<typeof deviceSaveResponseSchema>;

export const deviceResponseSchema = z.object({
  id: z.number(),
  accountID: z.number(),
  platform: z.string(),
  pushToken: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type DeviceResponse = z.infer<typeof deviceResponseSchema>;

export const deviceGetResponseSchema = z.object({
  device: deviceResponseSchema,
});
export type DeviceGetResponse = z.infer<typeof deviceGetResponseSchema>;
