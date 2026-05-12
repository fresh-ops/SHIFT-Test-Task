import z from "zod";

export type AuthStep = "request" | "confirm";

export function createFormValidator(step: AuthStep) {
  return z.object({
    phone: z.string("Поле является обязательным").nonempty("Поле является обязательным"),
    code: (step === "request"
      ? z.string()
      : z.string().length(6, "Код должен содержать 6 цифр")
    ).pipe(z.coerce.number()),
  });
}

type FormSchema = ReturnType<typeof createFormValidator>;

export type FormInput = z.input<FormSchema>;
export type FormOutput = z.output<FormSchema>;
