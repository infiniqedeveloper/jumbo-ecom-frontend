"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";
import InfoNote from "@/components/common/info-note";
import { isAppVersionLessThan } from "@/modules/app-versions/helpers/compare-app-versions";
import { isValidStoreUrl } from "@/modules/app-versions/helpers/store-url";
import type { AppPlatform } from "@/types/app-platform-configs";
import type { AppVersion } from "@/types/app-versions";

import { useActivateAppVersion } from "../hooks/use-activate-app-version";

interface IProps {
  platform: AppPlatform;
  release: AppVersion;
  activeRelease?: AppVersion | null;
  minSupportedVersion: string;
  storeUrl?: string | null;
  setOpen: (open: boolean) => void;
}

export default function ConfirmActivateAppVersionDialog({
  platform,
  release,
  activeRelease,
  minSupportedVersion,
  storeUrl,
  setOpen,
}: IProps) {
  const { isLoading, activateAppVersion } = useActivateAppVersion(() => {
    setOpen(false);
  });
  const isBelowMinimum = isAppVersionLessThan(
    release.version,
    minSupportedVersion,
  );
  const hasInvalidStoreUrl = !isValidStoreUrl(platform, storeUrl);
  const isRollback = Boolean(
    activeRelease &&
      isAppVersionLessThan(release.version, activeRelease.version),
  );
  const canConfirm = !isBelowMinimum && !hasInvalidStoreUrl;

  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title={isRollback ? "Confirm Rollback" : "Confirm Activate Release"}
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: isRollback ? "Rollback" : "Activate",
        variant: "default",
        isLoading,
        disabled: !canConfirm,
        onClick: () => {
          if (!canConfirm) return;
          void activateAppVersion(release.id).catch(() => undefined);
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
        {isRollback ? "Confirm Rollback" : "Confirm Activate Release"}
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {platform === "android" ? "Android" : "iOS"} will switch from{" "}
        <span className="font-medium text-foreground">
          {activeRelease?.version || "no active release"}
        </span>{" "}
        to{" "}
        <span className="font-medium text-foreground">{release.version}</span>{" "}
        with update type{" "}
        <span className="font-medium text-foreground">{release.updateType}</span>
        .
      </p>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {release.updateType === "FORCE"
          ? "Older installed apps below this version will be forced to update."
          : release.updateType === "OPTIONAL"
            ? "Older installed apps below this version will see an optional update prompt."
            : "Older installed apps will not be prompted to update."}{" "}
        Rolling back only changes the active release configuration. It does not
        remove a build from the store.
      </p>
      {isBelowMinimum ? (
        <InfoNote title="Minimum version is higher">
          This release is below the minimum supported version. Lower the minimum
          first, then activate or roll back.
        </InfoNote>
      ) : null}
      {hasInvalidStoreUrl ? (
        <InfoNote title="Store URL required">
          Save a valid HTTPS store URL for this platform before activating a
          release.
        </InfoNote>
      ) : null}
    </ActionDialog>
  );
}
