import { Button, Input } from "@mantine/core";
import { useFormContext } from "react-hook-form";

import { type FormInputs } from "../models/types";

export interface ConfirmFormProps {
  onSubmit: (data: FormInputs) => void;
}

export const ConfirmForm: React.FC<ConfirmFormProps> = ({ onSubmit }) => {
  const { register, handleSubmit } = useFormContext<FormInputs>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input {...register("phone", { required: true })} type="tel" />
      <Input {...register("code", { required: true })} type="number" />
      <Button type="submit">Confirm</Button>
    </form>
  );
};
