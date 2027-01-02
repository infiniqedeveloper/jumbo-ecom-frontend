"use client";

import { useState } from "react";

import { useModal } from "@/hooks/use-modal";
import { useAppMaintenance } from "@/modules/app-versions/hooks/use-app-maintenance";
import type { AppVersionsTab } from "@/types/app-versions";

import AppVersionsHeader from "./app-versions-header";
import AppVersionsHistoryPanel from "./app-versions-history-panel";
import AppVersionsReleasesPanel from "./app-versions-releases-panel";
import AppVersionsTabs from "./app-versions-tabs";
import ConfirmMaintenanceDialog from "./confirm-maintenance-dialog";

export default function AppVersionsScreen() {
  const [tab, setTab] = useState<AppVersionsTab>("android");
  const { maintenance, isLoading } = useAppMaintenance(true);
  const { modal, openModal, setOpen, isOpen } = useModal<"maintenance", boolean>();

  return (
    <div className="flex min-h-full min-w-0 flex-col gap-4 px-4 py-5 sm:px-6">
      <AppVersionsHeader
        isMaintenanceMode={Boolean(maintenance?.isMaintenanceMode)}
        isMaintenanceLoading={isLoading}
        onMaintenanceToggle={(nextValue) => openModal("maintenance", nextValue)}
      />
      <AppVersionsTabs value={tab} onChange={setTab} />
      {tab === "android" ? (
        <AppVersionsReleasesPanel platform="android" enabled />
      ) : null}
      {tab === "ios" ? (
        <AppVersionsReleasesPanel platform="ios" enabled />
      ) : null}
      {tab === "history" ? <AppVersionsHistoryPanel enabled /> : null}
      {isOpen("maintenance") && typeof modal.data === "boolean" ? (
        <ConfirmMaintenanceDialog nextValue={modal.data} setOpen={setOpen} />
      ) : null}
    </div>
  );
}
