import z from "zod";

export const CreateOtpResponse = z.object({
  success: z.boolean(),
  reason: z.string().optional(),
  retryDelay: z.number(),
});

export type CreateOtpResponse = z.infer<typeof CreateOtpResponse>;

export const User = z.object({
  _id: z.string(),
  phone: z.string(),
  city: z.string().optional(),
  email: z.string().optional(),
  firstname: z.string().optional(),
  lastname: z.string().optional(),
  middlename: z.string().optional(),
});

export const SignInResponse = z.object({
  success: z.boolean(),
  token: z.string(),
  user: User,
  reason: z.string().optional(),
});

export type SignInResponse = z.infer<typeof SignInResponse>;

export const SignInErrorResponse = z.object({
  success: z.boolean(),
  reason: z.string(),
});

export type SignInErrorResponse = z.infer<typeof SignInErrorResponse>;
