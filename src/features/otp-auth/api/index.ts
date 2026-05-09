import axios, { AxiosError } from "axios";
import { CreateOtpResponse, SignInErrorResponse, SignInResponse } from "./contracts";

const api = import.meta.env.VITE_API_URL;
const otpEndpoint = "/api/auth/otp";
const signInEndpoint = "/api/users/signin";

export const createOtp = async (phone: string): Promise<CreateOtpResponse> => {
  const { data } = await axios.post<CreateOtpResponse>(`${api}${otpEndpoint}`, {
    phone,
  });

  return CreateOtpResponse.parse(data);
};

export const signIn = async (
  code: number,
  phone: string
): Promise<SignInResponse | SignInErrorResponse> => {
  try {
    const { data } = await axios.post<SignInResponse>(`${api}${signInEndpoint}`, {
      code,
      phone,
    });

    return SignInResponse.parse(data);
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response) {
        return SignInErrorResponse.parse(error.response.data);
      }
    }

    return { success: false, reason: "" };
  }
};
