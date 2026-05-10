import { Stack, Title } from "@mantine/core";
import { useState } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";

import { createOtp, signIn } from "../api";
import { type AuthStep, type FormInputs } from "../models/types";
import { ConfirmForm } from "./ConfirmForm";
import { RequestForm } from "./RequestForm";

export const OtpAuth = () => {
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
      .then(() => {
        setConfirmedPhone(data.phone);
      })
      .catch((error) => console.error(error));
  };

  const onOtpSubmit = (data: FormInputs) => {
    signIn(data.code, data.phone)
      .then((response) => {
        console.log(response);
      })
      .catch((error) => {
        if (error instanceof Error) {
          console.error(error.message);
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
