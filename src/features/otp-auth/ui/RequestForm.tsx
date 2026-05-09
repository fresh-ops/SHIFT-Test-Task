import { Button, Input } from "@mantine/core";
import { type ReactEventHandler, type SubmitEventHandler, useState } from "react";

import { createOtp } from "../api";
import type { CreateOtpResponse } from "../api/contracts";

export interface RequestFormProps {
  onSuccess: (response: CreateOtpResponse) => void;
  onError: (error: Error) => void;
}

export const RequestForm: React.FC<RequestFormProps> = ({ onSuccess, onError }) => {
  const [phone, setPhone] = useState<string>("");
  const onPhoneChange: ReactEventHandler<HTMLInputElement> = (event) => {
    const raw = event.currentTarget.value;
    const cleaned = raw.replace(/[^\d]/g, "");
    setPhone(cleaned);
  };

  const [isLoading, setLoading] = useState<boolean>(false);
  const onSubmit: SubmitEventHandler = (event) => {
    event.preventDefault();
    if (!isLoading) {
      setLoading(true);
      createOtp(phone)
        .then((response) => onSuccess(response))
        .catch((error) => onError(error))
        .finally(() => {
          setLoading(false);
        });
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <Input value={phone} onChange={onPhoneChange} type="tel" loading={isLoading} />
      <Button type="submit">Done</Button>
    </form>
  );
};
