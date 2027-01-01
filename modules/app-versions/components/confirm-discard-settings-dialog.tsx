"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";

interface IProps {
  setOpen: (open: boolean) => void;
  onConfirm: () => void;
}

export default function ConfirmDiscardSettingsDialog({
  setOpen,
  onConfirm,
}: IProps) {
  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title="Discard Unsaved Changes"
      footerSize="sm"
      secondaryButton={{ label: "Keep editing", onClick: () => setOpen(false) }}
      primaryButton={{
        label: "Discard",
        variant: "destructive",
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
        Discard Unsaved Changes
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        This platform has unsaved settings. Switch tabs and discard those
        changes?
      </p>
    </ActionDialog>
  );
}
