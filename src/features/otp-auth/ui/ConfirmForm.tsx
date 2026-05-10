import { Button, Input, Stack, Text } from "@mantine/core";
import { useFormContext } from "react-hook-form";

import { type FormInputs } from "../models/types";

export interface ConfirmFormProps {
  onSubmit: (data: FormInputs) => void;
}

export const ConfirmForm: React.FC<ConfirmFormProps> = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useFormContext<FormInputs>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack gap="md">
        <Text>Введите проверочный код для входа в личный кабинет</Text>
        <Input {...register("phone", { required: true })} placeholder="Телефон" type="tel" />
        <Input.Wrapper error={errors.code && errors.code.message}>
          <Input
            {...register("code", {
              minLength: {
                value: 6,
                message: "Код должен содержать 6 цифр",
              },
            })}
            placeholder="Проверочный код"
            type="number"
            error={!!errors.code}
          />
        </Input.Wrapper>
        <Button type="submit">Войти</Button>
      </Stack>
    </form>
  );
};
