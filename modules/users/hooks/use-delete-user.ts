"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { deleteUser } from "@/services/users";

export function useDeleteUser(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteUser,
    onSuccess: async (response) => {
      if (response?.status) {
        toast.success("User deleted", {
          description: "User has been removed.",
        });
        onSuccess?.();
        await Promise.all(
          queryKeys.users.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
        );
      } else {
        toast.error("Failed to delete user", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Failed to delete user", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    deleteUser: mutateAsync,
  };
}
