"use client";

import { useState } from "react";

import { Switch } from "@/components/ui/switch";
import type { Brand } from "@/types/brands";

import { useToggleBrandStatus } from "../hooks/use-toggle-brand-status";

interface IProps {
  brand: Brand;
}

export default function BrandStatusCell({ brand }: IProps) {
  const { isLoading, toggleBrandStatus } = useToggleBrandStatus();
  const serverIsActive = Boolean(brand.isActive);
  const [optimisticStatus, setOptimisticStatus] = useState<{
    id: string;
    serverValue: boolean;
    value: boolean;
  } | null>(null);
  const isActive =
    optimisticStatus?.id === brand.id &&
    optimisticStatus.serverValue === serverIsActive
      ? optimisticStatus.value
      : serverIsActive;

  const handleStatusChange = async () => {
    if (isLoading) return;

    const nextIsActive = !isActive;
    setOptimisticStatus({
      id: brand.id,
      serverValue: serverIsActive,
      value: nextIsActive,
    });

    try {
      const response = await toggleBrandStatus(brand.id);

      if (!response?.status) {
        setOptimisticStatus(null);
        return;
      }

      setOptimisticStatus({
        id: brand.id,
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
        aria-label={`${isActive ? "Deactivate" : "Activate"} ${brand.name}`}
        className="cursor-pointer"
      />
    </div>
  );
}
