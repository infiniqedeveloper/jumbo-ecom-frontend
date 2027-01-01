"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";
import InfoNote from "@/components/common/info-note";
import { hasSavedMaintenanceCopy } from "@/modules/app-versions/helpers/saved-maintenance-copy";
import type { AppPlatform, AppPlatformConfig } from "@/types/app-platform-configs";

import { useToggleAppPlatformMaintenance } from "../hooks/use-toggle-app-platform-maintenance";

interface IProps {
  platform: AppPlatform;
  config: AppPlatformConfig;
  setOpen: (open: boolean) => void;
}

export default function ConfirmToggleMaintenanceDialog({
  platform,
  config,
  setOpen,
}: IProps) {
  const turningOn = !config.isMaintenanceMode;
  const missingCopy =
    turningOn &&
    !hasSavedMaintenanceCopy(config.maintenanceTitle, config.maintenanceMessage);
  const { isLoading, toggleAppPlatformMaintenance } =
    useToggleAppPlatformMaintenance(() => {
      setOpen(false);
    });

  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title={turningOn ? "Enable Maintenance" : "Disable Maintenance"}
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: turningOn ? "Enable" : "Disable",
        variant: turningOn ? "destructive" : "default",
        isLoading,
        disabled: missingCopy,
        onClick: () => {
          if (missingCopy) return;
          void toggleAppPlatformMaintenance(platform).catch(() => undefined);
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
        {turningOn ? "Enable Maintenance" : "Disable Maintenance"}
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {turningOn
          ? `Turn on maintenance for ${platform === "android" ? "Android" : "iOS"}? App users will see the maintenance screen immediately.`
          : `Turn off maintenance for ${platform === "android" ? "Android" : "iOS"}?`}
      </p>
      {missingCopy ? (
        <InfoNote title="Save maintenance copy first">
          Save the maintenance title and message before enabling maintenance
          mode.
        </InfoNote>
      ) : null}
    </ActionDialog>
  );
}
