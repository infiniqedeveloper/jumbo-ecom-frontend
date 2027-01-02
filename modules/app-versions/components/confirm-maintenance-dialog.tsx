"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";

import { useToggleMaintenance } from "../hooks/use-toggle-maintenance";

interface IProps {
  nextValue: boolean;
  setOpen: (open: boolean) => void;
}

export default function ConfirmMaintenanceDialog({
  nextValue,
  setOpen,
}: IProps) {
  const { isLoading, toggleMaintenance } = useToggleMaintenance(() => {
    setOpen(false);
  });
  const title = nextValue
    ? "Turn On Maintenance Mode"
    : "Turn Off Maintenance Mode";

  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title={title}
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: nextValue ? "Turn On" : "Turn Off",
        variant: nextValue ? "destructive" : "default",
        isLoading,
        onClick: () => {
          void toggleMaintenance({ isMaintenanceMode: nextValue }).catch(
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
      <h2 className="text-base font-semibold text-foreground">{title}</h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {nextValue
          ? "Android and iOS apps will show the maintenance screen until this is turned off."
          : "Android and iOS apps will become available again."}
      </p>
    </ActionDialog>
  );
}
