"use client";

import { useState } from "react";

import UnderlinedTabs from "@/components/common/underlined-tabs";
import { useModal } from "@/hooks/use-modal";
import type { AppPlatform } from "@/types/app-platform-configs";

import AppVersionsAccessGate from "./components/app-versions-access-gate";
import ConfirmDiscardSettingsDialog from "./components/confirm-discard-settings-dialog";
import PlatformTab from "./components/platform-tab";

const PLATFORM_TABS = [
  { label: "Android", value: "android" },
  { label: "iOS", value: "ios" },
];

export default function AppVersions() {
  const [platform, setPlatform] = useState<AppPlatform>("android");
  const [isSettingsDirty, setIsSettingsDirty] = useState(false);
  const { modal, openModal, setOpen, isOpen } = useModal<
    "discard",
    AppPlatform
  >();

  const handleTabChange = (value: string) => {
    const nextPlatform = value as AppPlatform;

    if (nextPlatform === platform) return;

    if (isSettingsDirty) {
      openModal("discard", nextPlatform);
      return;
    }

    setPlatform(nextPlatform);
    setIsSettingsDirty(false);
  };

  return (
    <AppVersionsAccessGate>
      <div className="flex min-h-full flex-col gap-4 px-4 py-5 sm:px-6">
        <UnderlinedTabs
          tabs={PLATFORM_TABS}
          value={platform}
          onValueChange={handleTabChange}
        />
        <PlatformTab
          key={platform}
          platform={platform}
          onDirtyChange={setIsSettingsDirty}
        />
      </div>
      {isOpen("discard") && modal.data ? (
        <ConfirmDiscardSettingsDialog
          setOpen={setOpen}
          onConfirm={() => {
            setPlatform(modal.data as AppPlatform);
            setOpen(false);
            setIsSettingsDirty(false);
          }}
        />
      ) : null}
    </AppVersionsAccessGate>
  );
}
