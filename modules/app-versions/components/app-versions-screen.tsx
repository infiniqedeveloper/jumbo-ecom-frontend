"use client";

import { useState } from "react";

import UnderlinedTabs from "@/components/common/underlined-tabs";
import { useModal } from "@/hooks/use-modal";
import { useAppMaintenance } from "@/modules/app-versions/hooks/use-app-maintenance";
import type { AppVersionsTab } from "@/types/app-versions";

import AppVersionsHeader from "./app-versions-header";
import AppVersionsHistoryPanel from "./app-versions-history-panel";
import AppVersionsReleasesPanel from "./app-versions-releases-panel";
import ConfirmMaintenanceDialog from "./confirm-maintenance-dialog";

const TABS = [
  { label: "Android", value: "android" },
  { label: "iOS", value: "ios" },
  { label: "History", value: "history" },
];

export default function AppVersionsScreen() {
  const [tab, setTab] = useState<AppVersionsTab>("android");
  const { maintenance, isLoading } = useAppMaintenance(true);
  const { modal, openModal, setOpen, isOpen } = useModal<"maintenance", boolean>();

  return (
    <div className="flex min-h-full flex-col gap-4 px-4 py-5 sm:px-6">
      <AppVersionsHeader
        isMaintenanceMode={Boolean(maintenance?.isMaintenanceMode)}
        isMaintenanceLoading={isLoading}
        onMaintenanceToggle={(nextValue) => openModal("maintenance", nextValue)}
      />
      <UnderlinedTabs
        tabs={TABS}
        value={tab}
        onValueChange={(value) => setTab(value as AppVersionsTab)}
      />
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
