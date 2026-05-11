import { Button, Input, Stack, Text } from "@mantine/core";
import { useFormContext } from "react-hook-form";

import { type Timer } from "@/shared/lib/useTimer";
import { PhoneInput } from "@/shared/ui/PhoneInput";

import { type FormInputs } from "../models/types";

export interface ConfirmFormProps {
  retryTimer: Timer;
  onRetry: () => void;
  onSubmit: (data: FormInputs) => void;
}

export const ConfirmForm: React.FC<ConfirmFormProps> = ({ retryTimer, onRetry, onSubmit }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useFormContext<FormInputs>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack gap="md">
        <Text>Введите проверочный код для входа в личный кабинет</Text>
        <PhoneInput
          name="phone"
          control={control}
          rules={{ required: "Поле является обязательным" }}
        />
        <Input.Wrapper error={errors.code && errors.code.message}>
          <Input
            {...register("code", {
              required: "Код должен содержать 6 цифр",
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
        {retryTimer.done && (
          <Button variant="transparent" onClick={onRetry}>
            Запросить код повторно
          </Button>
        )}
        {!retryTimer.done && (
          <Text c="dimmed">Запросить код повторно можно через {retryTimer.seconds} секунд</Text>
        )}
      </Stack>
    </form>
  );
};
