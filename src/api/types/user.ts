import { z } from 'zod';

export const userInfoSchema = z.object({
  id: z.string(),
  name: z.string(),
  clientId: z.string(),
  clientName: z.string(),
  login: z.string(),
  telegram: z.string(),
  domain: z.string(),
  lastLoginTime: z.string(),
  countPlaces: z.number(),
  emailSendRating: z.array(z.number()),
  telegramSendRating: z.array(z.number()),
  admin: z.boolean(),
  superAdmin: z.boolean(),
  isTeam: z.boolean(),
  darkTheme: z.boolean(),
  responsibilityAutoReplies: z.boolean(),
  autoRepliesAvailable: z.boolean(),
});
export type UserInfo = z.infer<typeof userInfoSchema>;

export const userInfoResponseSchema = z.object({
  user: userInfoSchema,
});
export type UserInfoResponse = z.infer<typeof userInfoResponseSchema>;
