"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { queryKeys } from "@/lib/query-keys";
import { deleteAppVersion } from "@/services/app-versions";

export function useDeleteAppVersion(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteAppVersion,
    onSuccess: async (response) => {
      if (response?.status) {
        toast.success("Release deleted", {
          description: "The inactive release has been removed.",
        });
        onSuccess?.();
        await Promise.all([
          ...queryKeys.appVersions.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
          ...queryKeys.auditLogs.all.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
        ]);
      } else {
        toast.error("Failed to delete release", {
          description: response?.message || "Please try again.",
        });
      }
    },
    onError: (error) => {
      toast.error("Failed to delete release", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    deleteAppVersion: mutateAsync,
  };
}
