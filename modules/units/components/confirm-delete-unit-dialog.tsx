"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";
import type { Unit } from "@/types/units";

import { useDeleteUnit } from "../hooks/use-delete-unit";

interface IProps {
  unit: Unit;
  setOpen: (open: boolean) => void;
  onDeleted?: () => void;
}

export default function ConfirmDeleteUnitDialog({
  unit,
  setOpen,
  onDeleted,
}: IProps) {
  const { isLoading, deleteUnit } = useDeleteUnit(() => {
    setOpen(false);
    onDeleted?.();
  });

  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title="Confirm Delete Unit"
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: "Delete",
        variant: "destructive",
        isLoading,
        onClick: () => {
          void deleteUnit({ id: unit.id }).catch(() => undefined);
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
        Confirm Delete Unit
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Are you sure you want to delete unit{" "}
        <span className="font-medium text-foreground">{unit.name}</span>? This
        action cannot be undone.
      </p>
    </ActionDialog>
  );
}
