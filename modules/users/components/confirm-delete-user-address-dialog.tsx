"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";
import type { UserAddress } from "@/types/user-addresses";

import { useDeleteUserAddress } from "../hooks/use-delete-user-address";

interface IProps {
  userId: string;
  address: UserAddress;
  setOpen: (open: boolean) => void;
  onDeleted?: () => void;
}

export default function ConfirmDeleteUserAddressDialog({
  userId,
  address,
  setOpen,
  onDeleted,
}: IProps) {
  const { isLoading, deleteUserAddress } = useDeleteUserAddress(() => {
    setOpen(false);
    onDeleted?.();
  });

  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title="Confirm Delete Address"
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: "Delete",
        variant: "destructive",
        isLoading,
        onClick: () => {
          void deleteUserAddress({ userId, id: address.id }).catch(
            () => undefined,
          );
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
        Confirm Delete Address
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Are you sure you want to delete{" "}
        <span className="font-medium text-foreground">
          {address.addressName || address.address}
        </span>
        ? This action cannot be undone.
      </p>
    </ActionDialog>
  );
}
