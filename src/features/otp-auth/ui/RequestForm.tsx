import { Button, Input, Stack, Text } from "@mantine/core";
import { useFormContext } from "react-hook-form";

import { type FormInputs } from "../models/types";

export interface RequestFormProps {
  onSubmit: (data: FormInputs) => void;
}

export const RequestForm: React.FC<RequestFormProps> = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useFormContext<FormInputs>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack gap="md">
        <Text>Введите номер телефона для входа в личный кабинет</Text>
        <Input.Wrapper error={errors.phone && errors.phone.message}>
          <Input
            {...register("phone", { required: "Поле является обязательным" })}
            placeholder="Телефон"
            type="tel"
            error={!!errors.phone}
          />
        </Input.Wrapper>
        <Button type="submit">Продолжить</Button>
      </Stack>
    </form>
  );
};
