"use client";

import { useState } from "react";

import { Switch } from "@/components/ui/switch";
import type { Product } from "@/types/products";

import { useToggleProductStatus } from "../hooks/use-toggle-product-status";

interface IProps {
  product: Product;
}

export default function ProductStatusCell({ product }: IProps) {
  const { isLoading, toggleProductStatus } = useToggleProductStatus();
  const serverIsActive = Boolean(product.isActive);
  const [optimisticStatus, setOptimisticStatus] = useState<{
    id: string;
    serverValue: boolean;
    value: boolean;
  } | null>(null);
  const isActive =
    optimisticStatus?.id === product.id &&
    optimisticStatus.serverValue === serverIsActive
      ? optimisticStatus.value
      : serverIsActive;

  const handleStatusChange = async () => {
    if (isLoading) return;

    const nextIsActive = !isActive;
    setOptimisticStatus({
      id: product.id,
      serverValue: serverIsActive,
      value: nextIsActive,
    });

    try {
      const response = await toggleProductStatus(product.id);

      if (!response?.status) {
        setOptimisticStatus(null);
        return;
      }

      setOptimisticStatus({
        id: product.id,
        serverValue: serverIsActive,
        value:
          typeof response.data?.isActive === "boolean"
            ? response.data.isActive
            : nextIsActive,
      });
    } catch {
      setOptimisticStatus(null);
    }
  };

  return (
    <div
      data-stop-row-click
      className="flex justify-center"
      onClick={(event) => event.stopPropagation()}
      onPointerDown={(event) => event.stopPropagation()}
    >
      <Switch
        checked={isActive}
        onCheckedChange={() => {
          void handleStatusChange();
        }}
        aria-label={`${isActive ? "Deactivate" : "Activate"} ${product.productName}`}
      />
    </div>
  );
}
