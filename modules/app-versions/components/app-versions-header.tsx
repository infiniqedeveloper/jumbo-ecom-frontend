"use client";

import PageBreadcrumb from "@/components/common/page-breadcrumb";
import PageTitle from "@/components/common/page-title";

import MaintenanceModeSwitch from "./maintenance-mode-switch";

interface IProps {
  isMaintenanceMode: boolean;
  isMaintenanceLoading: boolean;
  onMaintenanceToggle: (nextValue: boolean) => void;
}

export default function AppVersionsHeader({
  isMaintenanceMode,
  isMaintenanceLoading,
  onMaintenanceToggle,
}: IProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0 flex-1">
        <PageBreadcrumb items={[{ label: "App Versions" }]} />
        <PageTitle
          className="mt-2"
          title="App Versions"
          description="Manage Android and iOS releases and global maintenance mode."
        />
      </div>
      <MaintenanceModeSwitch
        checked={isMaintenanceMode}
        disabled={isMaintenanceLoading}
        onToggle={onMaintenanceToggle}
      />
    </div>
  );
}
