import { z } from 'zod';

export const tokenRequestSchema = z.object({
  username: z.string(),
  password: z.string(),
});
export type TokenRequest = z.infer<typeof tokenRequestSchema>;

export const tokenResponseSchema = z.object({
  accessToken: z.string(),
});
export type TokenResponse = z.infer<typeof tokenResponseSchema>;

export const loginRequestSchema = z.object({
  login: z.string(),
  password: z.string(),
});
export type LoginRequest = z.infer<typeof loginRequestSchema>;

export const tokenObjectSchema = z.object({
  refreshKey: z.string(),
  refreshKeyExpires: z.number(),
  accessKey: z.string(),
  accessKeyExpires: z.number(),
  id: z.number(),
});
export type TokenObject = z.infer<typeof tokenObjectSchema>;

export const loginResponseSchema = z.object({
  token: tokenObjectSchema,
});
export type LoginResponse = z.infer<typeof loginResponseSchema>;

export const refreshRequestSchema = z.object({
  refreshKey: z.string(),
});
export type RefreshRequest = z.infer<typeof refreshRequestSchema>;

export const refreshResponseSchema = z.object({
  token: tokenObjectSchema,
});
export type RefreshResponse = z.infer<typeof refreshResponseSchema>;
