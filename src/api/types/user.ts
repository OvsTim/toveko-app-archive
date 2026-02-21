import { z } from 'zod';

export const userInfoSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    clientId: z.string().optional().nullable(),
    clientID: z.union([z.string(), z.number()]).optional(),
    clientName: z.string(),
    login: z.string().optional().nullable(),
    telegram: z.string(),
    domain: z.string(),
    lastLoginTime: z.string(),
    countPlaces: z.number(),
    emailSendRating: z
      .union([z.array(z.number()), z.null()])
      .transform((a) => a ?? []),
    telegramSendRating: z
      .union([z.array(z.number()), z.null()])
      .transform((a) => a ?? []),
    admin: z.boolean(),
    superAdmin: z.boolean(),
    isTeam: z.boolean(),
    darkTheme: z.boolean(),
    responsibilityAutoReplies: z.boolean(),
    autoRepliesAvailable: z.boolean(),
  })
  .transform((u) => ({
    ...u,
    login: u.login ?? '',
    clientId:
      u.clientId != null && u.clientId !== ''
        ? String(u.clientId)
        : u.clientID != null
          ? String(u.clientID)
          : '',
  }));
export type UserInfo = z.infer<typeof userInfoSchema>;

export const userInfoResponseSchema = z.object({
  user: userInfoSchema,
});
export type UserInfoResponse = z.infer<typeof userInfoResponseSchema>;
