"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";
import type { AppVersion } from "@/types/app-versions";

import { useDeleteAppVersion } from "../hooks/use-delete-app-version";

interface IProps {
  appVersion: AppVersion;
  setOpen: (open: boolean) => void;
  onDeleted?: () => void;
}

export default function ConfirmDeleteAppVersionDialog({
  appVersion,
  setOpen,
  onDeleted,
}: IProps) {
  const { isLoading, deleteAppVersion } = useDeleteAppVersion(() => {
    setOpen(false);
    onDeleted?.();
  });

  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title="Confirm Delete Release"
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: "Delete",
        variant: "destructive",
        isLoading,
        onClick: () => {
          void deleteAppVersion({ id: appVersion.id }).catch(() => undefined);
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
        Confirm Delete Release
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Are you sure you want to delete version{" "}
        <span className="font-medium text-foreground">{appVersion.version}</span>
        ? This action cannot be undone.
      </p>
    </ActionDialog>
  );
}
