"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";

interface IProps {
  version: string;
  setOpen: (open: boolean) => void;
  isLoading: boolean;
  onConfirm: () => void;
}

export default function ConfirmForceUpdateDialog({
  version,
  setOpen,
  isLoading,
  onConfirm,
}: IProps) {
  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title="Confirm Force Update"
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: "Enable force update",
        variant: "default",
        isLoading,
        onClick: onConfirm,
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
        Confirm Force Update
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Release{" "}
        <span className="font-medium text-foreground">{version}</span> will force
        older installed apps to update before they can continue.
      </p>
    </ActionDialog>
  );
}
