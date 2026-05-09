import axios from "axios";
import { CreateOtpResponse } from "./contracts";

const api = import.meta.env.VITE_API_URL;
const otpEndpoint = "/api/auth/otp";

export const createOtp = async (phone: string): Promise<CreateOtpResponse> => {
  const { data } = await axios.post<CreateOtpResponse>(`${api}${otpEndpoint}`, {
    phone,
  });

  return CreateOtpResponse.parse(data);
};
