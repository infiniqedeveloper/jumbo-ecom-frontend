"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";
import type { Brand } from "@/types/brands";

import { useDeleteBrand } from "../hooks/use-delete-brand";

interface IProps {
  brand: Brand;
  setOpen: (open: boolean) => void;
  onDeleted?: () => void;
}

export default function ConfirmDeleteBrandDialog({
  brand,
  setOpen,
  onDeleted,
}: IProps) {
  const { isLoading, deleteBrand } = useDeleteBrand(() => {
    setOpen(false);
    onDeleted?.();
  });

  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title="Confirm Delete Brand"
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: "Delete",
        variant: "destructive",
        isLoading,
        onClick: () => {
          void deleteBrand({ id: brand.id }).catch(() => undefined);
        },
      }}
    >
      <CoolImage
        src="/icons/warning.png"
        alt="Warning"
        width={48}
        height={48}
        className="size-12 object-contain"
      />
      <h2 className="text-base font-semibold text-foreground">
        Confirm Delete Brand
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Are you sure you want to delete brand{" "}
        <span className="font-medium text-foreground">{brand.name}</span>? This
        action cannot be undone.
      </p>
    </ActionDialog>
  );
}
