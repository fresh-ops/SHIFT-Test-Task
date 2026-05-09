import { useState } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";

import { createOtp } from "../api";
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
    console.log(data);
    createOtp(data.phone)
      .then(() => {
        setConfirmedPhone(data.phone);
      })
      .catch((error) => console.error(error));
  };

  const onOtpSubmit = (data: FormInputs) => {
    console.log(data);
  };

  return (
    <div>
      <FormProvider {...methods}>
        {step === "request" && <RequestForm onSubmit={onPhoneSubmit} />}
        {step === "confirm" && <ConfirmForm onSubmit={onOtpSubmit} />}
      </FormProvider>
    </div>
  );
};
