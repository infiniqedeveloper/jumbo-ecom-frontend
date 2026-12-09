"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { useAuth } from "@/providers/auth-provider";
import { getErrorMessage } from "@/lib/error";
import { verifyOtp } from "@/services/auth";

export const useVerifyOtp = () => {
  const { login } = useAuth();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: verifyOtp,

    onSuccess: (response) => {
      if (
        response?.status &&
        response.data?.accessToken &&
        response.data?.refreshToken
      ) {
        login(response.data);
        return;
      }

      toast.error("Failed to Verify OTP", {
        description: response?.message || "Please try again.",
      });
    },

    onError: (error) => {
      toast.error("Failed to Verify OTP", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    verifyOtp: mutateAsync,
  };
};
