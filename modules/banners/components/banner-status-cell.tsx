"use client";

import { useState } from "react";

import { Switch } from "@/components/ui/switch";
import type { Banner } from "@/types/banners";

import { useToggleBannerStatus } from "../hooks/use-toggle-banner-status";

interface IProps {
  banner: Banner;
}

export default function BannerStatusCell({ banner }: IProps) {
  const { isLoading, toggleBannerStatus } = useToggleBannerStatus();
  const serverIsActive = Boolean(banner.isActive);
  const [optimisticStatus, setOptimisticStatus] = useState<{
    id: string;
    serverValue: boolean;
    value: boolean;
  } | null>(null);
  const isActive =
    optimisticStatus?.id === banner.id &&
    optimisticStatus.serverValue === serverIsActive
      ? optimisticStatus.value
      : serverIsActive;

  const handleStatusChange = async () => {
    if (isLoading) return;

    const nextIsActive = !isActive;
    setOptimisticStatus({
      id: banner.id,
      serverValue: serverIsActive,
      value: nextIsActive,
    });

    try {
      const response = await toggleBannerStatus(banner.id);

      if (!response?.status) {
        setOptimisticStatus(null);
        return;
      }

      setOptimisticStatus({
        id: banner.id,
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
      className="flex justify-center"
      onClick={(event) => event.stopPropagation()}
      onPointerDown={(event) => event.stopPropagation()}
    >
      <Switch
        checked={isActive}
        onCheckedChange={() => {
          void handleStatusChange();
        }}
        aria-label={`${isActive ? "Deactivate" : "Activate"} ${banner.name}`}
        className="cursor-pointer"
      />
    </div>
  );
}
