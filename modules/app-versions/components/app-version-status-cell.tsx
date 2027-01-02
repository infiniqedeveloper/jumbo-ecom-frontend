"use client";

import { useState } from "react";

import { Switch } from "@/components/ui/switch";
import type { AppVersion } from "@/types/app-versions";

import { useToggleAppVersionStatus } from "../hooks/use-toggle-app-version-status";

interface IProps {
  appVersion: AppVersion;
}

export default function AppVersionStatusCell({ appVersion }: IProps) {
  const { isLoading, toggleAppVersionStatus } = useToggleAppVersionStatus();
  const serverIsActive = Boolean(appVersion.isActive);
  const [optimisticStatus, setOptimisticStatus] = useState<{
    id: string;
    serverValue: boolean;
    value: boolean;
  } | null>(null);
  const isActive =
    optimisticStatus?.id === appVersion.id &&
    optimisticStatus.serverValue === serverIsActive
      ? optimisticStatus.value
      : serverIsActive;

  const handleStatusChange = async () => {
    if (isLoading) return;

    const nextIsActive = !isActive;
    setOptimisticStatus({
      id: appVersion.id,
      serverValue: serverIsActive,
      value: nextIsActive,
    });

    try {
      const response = await toggleAppVersionStatus(appVersion.id);

      if (!response?.status) {
        setOptimisticStatus(null);
        return;
      }

      setOptimisticStatus({
        id: appVersion.id,
        serverValue: serverIsActive,
        value:
          typeof response.data?.isActive === "boolean"
            ? response.data.isActive
            : nextIsActive,
      });
    } catch {
      setOptimisticStatus(null);
    }
  };

  return (
    <div
      data-stop-row-click
      className="flex items-center justify-center gap-2"
      onClick={(event) => event.stopPropagation()}
      onPointerDown={(event) => event.stopPropagation()}
    >
      <Switch
        checked={isActive}
        disabled={isLoading}
        isLoading={isLoading}
        onCheckedChange={() => {
          void handleStatusChange();
        }}
        aria-label={`${isActive ? "Deactivate" : "Activate"} ${appVersion.version}`}
        className={isLoading ? "cursor-not-allowed" : "cursor-pointer"}
      />
      <span className="text-sm text-foreground">
        {isActive ? "Active" : "Inactive"}
      </span>
    </div>
  );
}
