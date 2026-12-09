import type { ApiResponse } from "@/types/base";
import type {
  AuthTokens,
  AuthUser,
  LogoutResponse,
  RefreshTokenRequest,
  SendOtpRequest,
  SendOtpResponse,
  VerifyOtpRequest,
} from "@/types/auth";

import axiosAuth from "./axios-auth";
import axiosBase from "./axios-base";

export const sendOtp = async (
  payload: SendOtpRequest,
): Promise<ApiResponse<SendOtpResponse>> => {
  const response = await axiosBase.post("/auth/send-otp", payload);
  return response.data;
};

export const verifyOtp = async (
  payload: VerifyOtpRequest,
): Promise<ApiResponse<AuthTokens>> => {
  const response = await axiosBase.post("/auth/verify-otp", payload);
  return response.data;
};

export const refreshToken = async (
  data: RefreshTokenRequest,
): Promise<ApiResponse<AuthTokens>> => {
  const response = await axiosBase.post("/auth/refresh-token", data);
  return response.data;
};

export const getMe = async (
  signal?: AbortSignal,
): Promise<ApiResponse<AuthUser>> => {
  const response = await axiosAuth.get("/auth/me", { signal });
  return response.data;
};

export const logout = async (): Promise<ApiResponse<LogoutResponse>> => {
  const response = await axiosAuth.post("/auth/logout");
  return response.data;
};
