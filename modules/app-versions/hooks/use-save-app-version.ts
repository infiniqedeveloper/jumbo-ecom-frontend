"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { invalidateAppVersionQueries } from "@/modules/app-versions/helpers/invalidate-app-versions";
import { saveAppVersion } from "@/modules/app-versions/helpers/save-app-version";

export function useSaveAppVersion(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: saveAppVersion,
    onSuccess: async () => {
      toast.success("App version saved", {
        description: "Release details have been saved.",
      });
      onSuccess?.();
      await invalidateAppVersionQueries(queryClient);
    },
    onError: (error) => {
      toast.error("Could not save app version", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    saveAppVersion: mutateAsync,
  };
}
