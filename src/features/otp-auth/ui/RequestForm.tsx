import { Button, Input } from "@mantine/core";
import { useFormContext } from "react-hook-form";

import { type FormInputs } from "../models/types";

export interface RequestFormProps {
  onSubmit: (data: FormInputs) => void;
}

export const RequestForm: React.FC<RequestFormProps> = ({ onSubmit }) => {
  const { register, handleSubmit } = useFormContext<FormInputs>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input {...register("phone", { required: true })} type="tel" />
      <Button type="submit">Next</Button>
    </form>
  );
};
