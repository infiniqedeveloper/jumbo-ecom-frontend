"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { ROUTES } from "@/constants/routes";
import { getErrorMessage } from "@/lib/error";
import { sendOtp } from "@/services/auth";

interface UseSendOtpOptions {
  showSuccessToast?: boolean;
}

export const useSendOtp = ({
  showSuccessToast = true,
}: UseSendOtpOptions = {}) => {
  const router = useRouter();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: sendOtp,

    onSuccess: (response) => {
      if (response?.status) {
        if (showSuccessToast) {
          toast.success("OTP sent.", {
            description:
              response.message || "We've sent an OTP to your contact number.",
          });
        }
        router.push(ROUTES.AUTH.VERIFY_OTP);
        return;
      }

      toast.error("Failed to send OTP.", {
        description: response?.message || "Please try again.",
      });
    },

    onError: (error) => {
      toast.error("Failed to send OTP.", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    sendOtp: mutateAsync,
  };
};
