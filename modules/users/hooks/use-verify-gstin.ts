"use client";

import { useMutation } from "@tanstack/react-query";

import { checkGstin } from "@/services/gstin";

export function useVerifyGstin() {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (gstFormatted: string) => checkGstin(gstFormatted),
  });

  return {
    isLoading: isPending,
    verifyGstin: mutateAsync,
  };
}
