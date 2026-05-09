import { useState } from "react";

import type { CreateOtpResponse } from "../api/contracts";
import { type AuthStep } from "../models/types";
import { ConfirmForm } from "./ConfirmForm";
import { RequestForm } from "./RequestForm";

export const OtpAuth = () => {
  const [step, setStep] = useState<AuthStep>("request");

  const onRequestSuccess = (response: CreateOtpResponse) => {
    console.log(response);
    setStep("confirm");
  };
  const onRequestError = (error: Error) => {
    console.error(error.message);
  };

  return (
    <div>
      {step === "request" && <RequestForm onSuccess={onRequestSuccess} onError={onRequestError} />}
      {step === "confirm" && <ConfirmForm />}
    </div>
  );
};
