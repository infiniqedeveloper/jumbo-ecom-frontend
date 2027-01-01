"use client";

import PreviewDialog from "@/components/common/preview-dialog";
import { formatIstDateTime, istPickerValueToIso } from "@/modules/app-versions/helpers/ist-datetime";

import AppVersionMobilePreview from "./app-version-mobile-preview";

interface IProps {
  setOpen: (open: boolean) => void;
  updateTitle?: string | null;
  updateMessage?: string | null;
  updateBadgeLabel?: string | null;
  updateButtonLabel?: string | null;
  maintenanceTitle?: string | null;
  maintenanceMessage?: string | null;
  maintenanceRetryButtonLabel?: string | null;
  maintenanceCloseButtonLabel?: string | null;
  maintenanceEndLabel?: string | null;
  maintenanceEndAt?: string | null;
}

export default function AppVersionPreviewDialog({
  setOpen,
  updateTitle,
  updateMessage,
  updateBadgeLabel,
  updateButtonLabel,
  maintenanceTitle,
  maintenanceMessage,
  maintenanceRetryButtonLabel,
  maintenanceCloseButtonLabel,
  maintenanceEndLabel,
  maintenanceEndAt,
}: IProps) {
  const endIso = maintenanceEndAt?.includes("+")
    ? maintenanceEndAt
    : istPickerValueToIso(maintenanceEndAt);

  return (
    <PreviewDialog onClose={() => setOpen(false)} title="App screen preview">
      <AppVersionMobilePreview
        updateTitle={updateTitle}
        updateMessage={updateMessage}
        updateBadgeLabel={updateBadgeLabel}
        updateButtonLabel={updateButtonLabel}
        maintenanceTitle={maintenanceTitle}
        maintenanceMessage={maintenanceMessage}
        maintenanceRetryButtonLabel={maintenanceRetryButtonLabel}
        maintenanceCloseButtonLabel={maintenanceCloseButtonLabel}
        maintenanceEndLabel={maintenanceEndLabel}
        maintenanceEndAtLabel={formatIstDateTime(endIso)}
      />
    </PreviewDialog>
  );
}
