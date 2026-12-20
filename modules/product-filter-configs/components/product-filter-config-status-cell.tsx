"use client";

import { Switch } from "@/components/ui/switch";
import { useToggleProductFilterConfigStatus } from "@/modules/product-filter-configs/hooks/use-toggle-product-filter-config-status";
import type { ProductFilterConfig } from "@/types/product-filter-configs";

interface IProps {
  config: ProductFilterConfig;
}

export default function ProductFilterConfigStatusCell({ config }: IProps) {
  const { isLoading, toggleProductFilterConfigStatus } =
    useToggleProductFilterConfigStatus();

  return (
    <div
      data-stop-row-click
      className="flex justify-center"
      onClick={(event) => event.stopPropagation()}
      onPointerDown={(event) => event.stopPropagation()}
    >
      <Switch
        checked={config.isActive}
        disabled={isLoading}
        onCheckedChange={() => {
          void toggleProductFilterConfigStatus(config.id);
        }}
        aria-label={`${config.isActive ? "Deactivate" : "Activate"} ${config.scopeName}`}
        className="cursor-pointer"
      />
    </div>
  );
}
