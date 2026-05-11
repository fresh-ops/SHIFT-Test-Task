import { Stack, Title } from "@mantine/core";
import { useState } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";

import { createOtp, signIn } from "../api";
import { type AuthStep, type FormInputs } from "../models/types";
import { ConfirmForm } from "./ConfirmForm";
import { RequestForm } from "./RequestForm";

export interface OtpAuthProps {
  onSuccess: (token: string) => void;
  onError: (message: string) => void;
}

export const OtpAuth: React.FC<OtpAuthProps> = ({ onSuccess, onError }) => {
  const methods = useForm<FormInputs>({
    shouldUnregister: true,
  });
  const [confirmedPhone, setConfirmedPhone] = useState<string | undefined>(undefined);
  const phone = useWatch({
    control: methods.control,
    name: "phone",
  });
  const step: AuthStep = confirmedPhone && confirmedPhone === phone ? "confirm" : "request";

  const onPhoneSubmit = (data: FormInputs) => {
    createOtp(data.phone)
      .then((response) => {
        if (response.success) {
          setConfirmedPhone(data.phone);
        } else {
          onError(response.reason || "Неизвестная ошибка");
        }
      })
      .catch((error) => {
        if (error instanceof Error) {
          onError(error.message);
        } else {
          onError(String(error));
        }
      });
  };

  const onOtpSubmit = (data: FormInputs) => {
    signIn(data.code, data.phone)
      .then((response) => {
        if (response.success && "token" in response) {
          onSuccess(response.token);
        } else {
          onError(response.reason || "Неизвестная ошибка");
        }
      })
      .catch((error) => {
        if (error instanceof Error) {
          onError(error.message);
        } else {
          onError(String(error));
        }
      });
  };

  return (
    <div>
      <FormProvider {...methods}>
        <Stack gap="md">
          <Title order={1} size="h2">
            Вход
          </Title>
          {step === "request" && <RequestForm onSubmit={onPhoneSubmit} />}
          {step === "confirm" && <ConfirmForm onSubmit={onOtpSubmit} />}
        </Stack>
      </FormProvider>
    </div>
  );
};
