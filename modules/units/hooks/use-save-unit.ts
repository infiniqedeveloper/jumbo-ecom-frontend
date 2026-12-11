"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { saveUnit } from "@/modules/units/helpers/save-unit";

export function useSaveUnit(onSuccess?: () => void) {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: saveUnit,
    onSuccess: () => {
      toast.success("Unit saved", {
        description: "Unit details have been saved.",
      });
      onSuccess?.();
      void queryClient.invalidateQueries({ queryKey: ["units"] });
    },
    onError: (error) => {
      toast.error("Could not save unit", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
      void queryClient.invalidateQueries({ queryKey: ["units"] });
    },
  });

  return {
    isLoading: isPending,
    saveUnit: mutateAsync,
  };
}
