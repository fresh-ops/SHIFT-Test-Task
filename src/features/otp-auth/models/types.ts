export type AuthStep = "request" | "confirm";

export interface FormInputs {
  phone: string;
  code: number;
}
