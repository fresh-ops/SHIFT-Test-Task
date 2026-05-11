import { Button, Stack, Text } from "@mantine/core";
import { useFormContext } from "react-hook-form";

import { PhoneInput } from "@/shared/ui/PhoneInput";

import { type FormInputs } from "../models/types";

export interface RequestFormProps {
  onSubmit: (data: FormInputs) => void;
}

export const RequestForm: React.FC<RequestFormProps> = ({ onSubmit }) => {
  const { handleSubmit, control } = useFormContext<FormInputs>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack gap="md">
        <Text>Введите номер телефона для входа в личный кабинет</Text>
        <PhoneInput
          name="phone"
          control={control}
          rules={{ required: "Поле является обязательным" }}
        />
        <Button type="submit">Продолжить</Button>
      </Stack>
    </form>
  );
};
