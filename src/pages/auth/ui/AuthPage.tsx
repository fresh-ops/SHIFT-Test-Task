import { Container } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { CheckIcon, XIcon } from "@phosphor-icons/react";

import { OtpAuth } from "@/features/otp-auth";

export const AuthPage = () => {
  const onAuthSuccess = () => {
    notifications.show({
      message: "Вход выполнен успешно",
      color: "teal",
      icon: <CheckIcon size={20} weight="bold" />,
    });
  };
  const onAuthError = (message: string) => {
    notifications.show({
      title: "Ошибка",
      message,
      color: "red",
      icon: <XIcon size={20} weight="bold" />,
    });
  };

  return (
    <Container py="xl">
      <OtpAuth onSuccess={onAuthSuccess} onError={onAuthError} />
    </Container>
  );
};
