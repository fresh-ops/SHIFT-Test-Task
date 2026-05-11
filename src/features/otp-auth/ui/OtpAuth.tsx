import { Stack, Title } from "@mantine/core";
import { useState } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";

import { useTimer } from "@/shared/lib/useTimer";

import { createOtp, signIn } from "../api";
import { type AuthStep, type FormInputs } from "../models/types";
import { ConfirmForm } from "./ConfirmForm";
import { RequestForm } from "./RequestForm";

export interface OtpAuthProps {
  onSuccess: (token: string) => void;
  onError: (message: string) => void;
}

export const OtpAuth: React.FC<OtpAuthProps> = ({ onSuccess, onError }) => {
  const methods = useForm<FormInputs>();
  const [confirmedPhone, setConfirmedPhone] = useState<string | undefined>(undefined);
  const phone = useWatch({
    control: methods.control,
    name: "phone",
  });
  const step: AuthStep = confirmedPhone && confirmedPhone === phone ? "confirm" : "request";
  const timer = useTimer(0);

  const handleError = (error: unknown) => {
    if (error instanceof Error) {
      onError(error.message);
    } else {
      onError(String(error));
    }
  };

  const onPhoneSubmit = async (data: FormInputs) => {
    try {
      const response = await createOtp(data.phone);
      if (response.success) {
        setConfirmedPhone(data.phone);
        timer.restart(response.retryDelay);
        methods.resetField("code");
      } else {
        onError(response.reason || "Неизвестная ошибка");
      }
    } catch (error) {
      handleError(error);
    }
  };

  const onRetry = async () => {
    if (!confirmedPhone) return;
    try {
      const response = await createOtp(confirmedPhone);
      if (response.success) {
        timer.restart(response.retryDelay);
      } else {
        onError(response.reason || "Неизвестная ошибка");
      }
    } catch (error) {
      handleError(error);
    }
  };

  const onOtpSubmit = async (data: FormInputs) => {
    try {
      const response = await signIn(data.code, data.phone);
      if (response.success && "token" in response) {
        onSuccess(response.token);
      } else {
        onError(response.reason || "Неизвестная ошибка");
      }
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <div>
      <FormProvider {...methods}>
        <Stack gap="md">
          <Title order={1} size="h2">
            Вход
          </Title>
          {step === "request" && <RequestForm onSubmit={onPhoneSubmit} />}
          {step === "confirm" && (
            <ConfirmForm retryTimer={timer} onRetry={onRetry} onSubmit={onOtpSubmit} />
          )}
        </Stack>
      </FormProvider>
    </div>
  );
};
