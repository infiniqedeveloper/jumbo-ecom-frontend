"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";
import type { Role } from "@/types/roles";

import { useDeleteRole } from "../hooks/use-delete-role";

interface IProps {
  role: Role;
  setOpen: (open: boolean) => void;
  onDeleted?: () => void;
}

export default function ConfirmDeleteRoleDialog({
  role,
  setOpen,
  onDeleted,
}: IProps) {
  const { isLoading, deleteRole } = useDeleteRole(() => {
    setOpen(false);
    onDeleted?.();
  });

  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title="Confirm Delete Role"
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: "Delete",
        variant: "destructive",
        isLoading,
        onClick: () => {
          void deleteRole({ id: role.id }).catch(() => undefined);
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
        Confirm Delete Role
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Are you sure you want to delete role{" "}
        <span className="font-medium text-foreground">{role.name}</span>? This
        action cannot be undone.
      </p>
    </ActionDialog>
  );
}
