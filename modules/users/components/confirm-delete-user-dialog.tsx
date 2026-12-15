"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";
import type { User } from "@/types/users";

import { useDeleteUser } from "../hooks/use-delete-user";

interface IProps {
  user: User;
  setOpen: (open: boolean) => void;
  onDeleted?: () => void;
}

export default function ConfirmDeleteUserDialog({
  user,
  setOpen,
  onDeleted,
}: IProps) {
  const { isLoading, deleteUser } = useDeleteUser(() => {
    setOpen(false);
    onDeleted?.();
  });

  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title="Confirm Delete User"
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: "Delete",
        variant: "destructive",
        isLoading,
        onClick: () => {
          void deleteUser({ id: user.id }).catch(() => undefined);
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
        Confirm Delete User
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Are you sure you want to delete user{" "}
        <span className="font-medium text-foreground">{user.name}</span>? This
        action cannot be undone.
      </p>
    </ActionDialog>
  );
}
