"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";

interface IProps {
  currentVersion: string;
  nextVersion: string;
  setOpen: (open: boolean) => void;
  isLoading: boolean;
  onConfirm: () => void;
}

export default function ConfirmRaiseMinVersionDialog({
  currentVersion,
  nextVersion,
  setOpen,
  isLoading,
  onConfirm,
}: IProps) {
  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title="Confirm Raise Minimum Version"
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: "Raise minimum",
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
        Confirm Raise Minimum Version
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Raising the minimum supported version from{" "}
        <span className="font-medium text-foreground">{currentVersion}</span> to{" "}
        <span className="font-medium text-foreground">{nextVersion}</span> will
        force older installed apps to update.
      </p>
    </ActionDialog>
  );
}
