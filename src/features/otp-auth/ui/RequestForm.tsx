import { Button, Stack, Text } from "@mantine/core";
import { useFormContext } from "react-hook-form";

import { PhoneInput } from "@/shared/ui/PhoneInput";

import { type FormInput, type FormOutput } from "../models/types";

export interface RequestFormProps {
  onSubmit: (data: FormOutput) => void;
}

export const RequestForm: React.FC<RequestFormProps> = ({ onSubmit }) => {
  const { handleSubmit, control } = useFormContext<FormInput, unknown, FormOutput>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack gap="md">
        <Text>Введите номер телефона для входа в личный кабинет</Text>
        <PhoneInput name="phone" control={control} />
        <Button type="submit">Продолжить</Button>
      </Stack>
    </form>
  );
};
