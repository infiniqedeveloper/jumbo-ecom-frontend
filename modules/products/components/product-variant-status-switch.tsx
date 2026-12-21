"use client";

import { useState } from "react";

import { Switch } from "@/components/ui/switch";
import type { ProductVariant } from "@/types/products";

import { useToggleProductVariantStatus } from "../hooks/use-toggle-product-variant-status";

interface IProps {
  productId: string;
  variant: ProductVariant;
  disabled?: boolean;
  onUpdated?: (variant: ProductVariant) => void;
}

export default function ProductVariantStatusSwitch({
  productId,
  variant,
  disabled = false,
  onUpdated,
}: IProps) {
  const { isLoading, toggleProductVariantStatus } =
    useToggleProductVariantStatus();
  const serverIsActive = Boolean(variant.isActive);
  const [optimisticStatus, setOptimisticStatus] = useState<{
    id: string;
    serverValue: boolean;
    value: boolean;
  } | null>(null);
  const isActive =
    optimisticStatus?.id === variant.id &&
    optimisticStatus.serverValue === serverIsActive
      ? optimisticStatus.value
      : serverIsActive;

  const handleStatusChange = async () => {
    if (isLoading || disabled) return;

    const nextIsActive = !isActive;
    setOptimisticStatus({
      id: variant.id,
      serverValue: serverIsActive,
      value: nextIsActive,
    });

    try {
      const response = await toggleProductVariantStatus({
        productId,
        variantId: variant.id,
      });

      if (!response?.status) {
        setOptimisticStatus(null);
        return;
      }

      const nextVariant = response.data ?? {
        ...variant,
        isActive: nextIsActive,
      };

      setOptimisticStatus({
        id: variant.id,
        serverValue: serverIsActive,
        value:
          typeof nextVariant.isActive === "boolean"
            ? nextVariant.isActive
            : nextIsActive,
      });
      onUpdated?.(nextVariant);
    } catch {
      setOptimisticStatus(null);
    }
  };

  return (
    <div
      className="flex shrink-0 items-center gap-2"
      onClick={(event) => event.stopPropagation()}
      onPointerDown={(event) => event.stopPropagation()}
    >
      <span className="text-xs text-muted-foreground">
        {isActive ? "Active" : "Inactive"}
      </span>
      <Switch
        checked={isActive}
        disabled={disabled}
        isLoading={isLoading}
        onCheckedChange={() => {
          void handleStatusChange();
        }}
        aria-label={`${isActive ? "Deactivate" : "Activate"} ${variant.name}`}
      />
    </div>
  );
}
