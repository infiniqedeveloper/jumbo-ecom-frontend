"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { saveVariationAttributes } from "@/modules/products/helpers/save-variation-attributes";

export function useSaveVariationAttributes() {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: saveVariationAttributes,
    onSuccess: () => {
      toast.success("Variations saved", {
        description: "Attributes and variations have been saved.",
      });
    },
    onError: (error) => {
      toast.error("Could not save variations", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isSavingAttributes: isPending,
    saveVariationAttributes: mutateAsync,
  };
}
