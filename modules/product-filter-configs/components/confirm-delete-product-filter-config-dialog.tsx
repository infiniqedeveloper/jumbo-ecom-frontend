"use client";

import ActionDialog from "@/components/common/action-dialog";
import { useDeleteProductFilterConfig } from "@/modules/product-filter-configs/hooks/use-delete-product-filter-config";
import type { ProductFilterConfig } from "@/types/product-filter-configs";

interface IProps {
  config: ProductFilterConfig;
  setOpen: (open: boolean) => void;
  onDeleted?: () => void;
}

export default function ConfirmDeleteProductFilterConfigDialog({
  config,
  setOpen,
  onDeleted,
}: IProps) {
  const { isLoading, deleteProductFilterConfig } =
    useDeleteProductFilterConfig(() => {
      setOpen(false);
      onDeleted?.();
    });

  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title="Confirm Delete Filter Configuration"
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: "Delete",
        variant: "destructive",
        isLoading,
        onClick: () => {
          void deleteProductFilterConfig({ id: config.id }).catch(
            () => undefined,
          );
        },
      }}
    >
      <p className="text-sm text-muted-foreground">
        Delete the filter configuration for {config.scopeName}? The product
        listing will stop using these filters.
      </p>
    </ActionDialog>
  );
}
