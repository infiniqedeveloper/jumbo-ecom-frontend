"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { checkGstin } from "@/services/gstin";
import type { GstinCheckResponse } from "@/types/gstin";

function getGstinFailureMessage(response: GstinCheckResponse): string {
  return (
    response.data?.errorMsg?.trim() ||
    response.errorMsg?.trim() ||
    response.message?.trim() ||
    "GST number could not be verified."
  );
}

export function useVerifyGstin() {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (gstFormatted: string) => checkGstin(gstFormatted),
    onSuccess: (response) => {
      if (response.flag) {
        toast.success("GST verified", {
          description: "Business name and registered address have been filled.",
        });
        return;
      }

      toast.error("Could not verify GST", {
        description: getGstinFailureMessage(response),
      });
    },
    onError: (error) => {
      toast.error("Could not verify GST", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    verifyGstin: mutateAsync,
  };
}
