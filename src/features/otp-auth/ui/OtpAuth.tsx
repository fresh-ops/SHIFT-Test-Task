import { zodResolver } from "@hookform/resolvers/zod";
import { Stack, Title } from "@mantine/core";
import { useEffect, useState } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";

import { useTimer } from "@/shared/lib/useTimer";

import { createOtp, signIn } from "../api";
import {
  type AuthStep,
  createFormValidator,
  type FormInput,
  type FormOutput,
} from "../models/types";
import { ConfirmForm } from "./ConfirmForm";
import { RequestForm } from "./RequestForm";

export interface OtpAuthProps {
  onSuccess: (token: string) => void;
  onError: (message: string) => void;
}

export const OtpAuth: React.FC<OtpAuthProps> = ({ onSuccess, onError }) => {
  const [step, setStep] = useState<AuthStep>("request");
  const methods = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(createFormValidator(step)),
    defaultValues: {
      phone: "",
      code: "",
    },
  });
  const phone = useWatch({
    name: "phone",
    control: methods.control,
  });
  const timer = useTimer(0);

  useEffect(() => {
    // We need to request new OTP for a new phone number
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStep("request");
  }, [phone, setStep]);

  const handleError = (error: unknown) => {
    if (error instanceof Error) {
      onError(error.message);
    } else {
      onError(String(error));
    }
  };

  const onPhoneSubmit = async (data: FormOutput) => {
    try {
      const response = await createOtp(data.phone);
      if (response.success) {
        timer.restart(response.retryDelay);
        setStep("confirm");
        methods.resetField("code");
      } else {
        onError(response.reason || "Неизвестная ошибка");
      }
    } catch (error) {
      handleError(error);
    }
  };

  const onRetry = async () => {
    try {
      const response = await createOtp(phone);
      if (response.success) {
        timer.restart(response.retryDelay);
      } else {
        onError(response.reason || "Неизвестная ошибка");
      }
    } catch (error) {
      handleError(error);
    }
  };

  const onOtpSubmit = async (data: FormOutput) => {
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
