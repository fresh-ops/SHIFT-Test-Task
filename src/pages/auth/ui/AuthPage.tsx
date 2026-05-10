import { Container } from "@mantine/core";

import { OtpAuth } from "@/features/otp-auth";

export const AuthPage = () => {
  return (
    <Container py="xl">
      <OtpAuth />
    </Container>
  );
};
