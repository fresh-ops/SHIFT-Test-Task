import z from "zod";

export const CreateOtpResponse = z.object({
  success: z.boolean(),
  reason: z.string().optional(),
  retryDelay: z.number(),
});

export type CreateOtpResponse = z.infer<typeof CreateOtpResponse>;
