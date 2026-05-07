import { useState } from "react";

import { type AuthStep } from "../models/types";
import { ConfirmForm } from "./ConfirmForm";
import { RequestForm } from "./RequestForm";

export const OtpAuth = () => {
  const [step] = useState<AuthStep>("request");

  return (
    <div>
      {step === "request" && <RequestForm />}
      {step === "confirm" && <ConfirmForm />}
    </div>
  );
};
