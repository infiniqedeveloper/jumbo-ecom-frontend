"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";
import type { Product } from "@/types/products";

import { useDeleteProduct } from "../hooks/use-delete-product";

interface IProps {
  product: Product;
  setOpen: (open: boolean) => void;
  onDeleted?: () => void;
}

export default function ConfirmDeleteProductDialog({
  product,
  setOpen,
  onDeleted,
}: IProps) {
  const { isLoading, deleteProduct } = useDeleteProduct(() => {
    setOpen(false);
    onDeleted?.();
  });

  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title="Confirm Delete Product"
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: "Delete",
        variant: "destructive",
        isLoading,
        onClick: () => {
          void deleteProduct({ id: product.id }).catch(() => undefined);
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
        Confirm Delete Product
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Are you sure you want to delete product{" "}
        <span className="font-medium text-foreground">{product.productName}</span>
        ? This action cannot be undone.
      </p>
    </ActionDialog>
  );
}
