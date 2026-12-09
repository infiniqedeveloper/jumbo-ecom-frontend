"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";
import type { Category } from "@/types/categories";

import { useDeleteCategory } from "../hooks/use-delete-category";

interface IProps {
  category: Category;
  setOpen: (open: boolean) => void;
  onDeleted?: () => void;
}

export default function ConfirmDeleteCategoryDialog({
  category,
  setOpen,
  onDeleted,
}: IProps) {
  const { isLoading, deleteCategory } = useDeleteCategory(() => {
    setOpen(false);
    onDeleted?.();
  });

  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title="Confirm Delete Category"
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: "Delete",
        variant: "destructive",
        isLoading,
        onClick: () => {
          void deleteCategory({ id: category.id }).catch(() => undefined);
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
        Confirm Delete Category
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Are you sure you want to delete category{" "}
        <span className="font-medium text-foreground">{category.name}</span>?
        This action cannot be undone.
      </p>
    </ActionDialog>
  );
}
