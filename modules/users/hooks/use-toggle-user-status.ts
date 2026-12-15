"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { updateUserStatus } from "@/services/users";

export const USER_STATUS_MUTATION_KEY = ["users", "toggle-status"] as const;

export function useToggleUserStatus() {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationKey: USER_STATUS_MUTATION_KEY,
    mutationFn: updateUserStatus,
    onSuccess: async (response) => {
      if (response?.status) {
        await Promise.all(
          queryKeys.users.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
        );
      } else {
        toast.error("Failed to update user status", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Error while updating user status", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    toggleUserStatus: mutateAsync,
  };
}
