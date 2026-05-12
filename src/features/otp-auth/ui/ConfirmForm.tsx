import { Button, MaskInput, Stack, Text } from "@mantine/core";
import { useFormContext } from "react-hook-form";

import { type Timer } from "@/shared/lib/useTimer";
import { PhoneInput } from "@/shared/ui/PhoneInput";

import { type FormInput, type FormOutput } from "../models/types";

export interface ConfirmFormProps {
  retryTimer: Timer;
  onRetry: () => void;
  onSubmit: (data: FormOutput) => void;
}

export const ConfirmForm: React.FC<ConfirmFormProps> = ({ retryTimer, onRetry, onSubmit }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useFormContext<FormInput, unknown, FormOutput>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack gap="md">
        <Text>Введите проверочный код для входа в личный кабинет</Text>
        <PhoneInput name="phone" control={control} />
        <MaskInput
          {...register("code")}
          placeholder="Проверочный код"
          mask="999999"
          error={errors.code && errors.code.message}
        />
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
