"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { updateUnitStatus } from "@/services/units";

export const UNIT_STATUS_MUTATION_KEY = ["units", "toggle-status"] as const;

export function useToggleUnitStatus() {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationKey: UNIT_STATUS_MUTATION_KEY,
    mutationFn: updateUnitStatus,
    onSuccess: async (response) => {
      if (response?.status) {
        await Promise.all(
          queryKeys.units.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
        );
      } else {
        toast.error("Failed to update unit status", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Error while updating unit status", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    toggleUnitStatus: mutateAsync,
  };
}
