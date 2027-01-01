"use client";

import { useCallback, useMemo, useState } from "react";
import type { OnChangeFn, SortingState } from "@tanstack/react-table";

import BaseSkeleton from "@/components/common/base-skeleton";
import NoData from "@/components/common/no-data";
import SectionWrapper from "@/components/common/section-wrapper";
import { useListingState } from "@/contexts/listing-context";
import { useListingSearch } from "@/hooks/use-listing-search";
import { useModal } from "@/hooks/use-modal";
import { env } from "@/lib/config";
import { toAppVersionStatus } from "@/modules/app-versions/helpers/app-version-list-params";
import { toUpdateAppPlatformConfigPayload } from "@/modules/app-versions/helpers/platform-settings-payload";
import { toPreviewFromConfig } from "@/modules/app-versions/helpers/preview-values";
import type { PlatformSettingsFormValues } from "@/modules/app-versions/helpers/validation-schemas";
import { useAppPlatformConfig } from "@/modules/app-versions/hooks/use-app-platform-config";
import { useAppVersions } from "@/modules/app-versions/hooks/use-app-versions";
import { useUpdateAppPlatformConfig } from "@/modules/app-versions/hooks/use-update-app-platform-config";
import type { AppPlatform } from "@/types/app-platform-configs";
import type {
  AppVersion,
  AppVersionListingState,
  AppVersionSortBy,
  GetAppVersionsParams,
} from "@/types/app-versions";

import AppVersionPreviewDialog from "./app-version-preview-dialog";
import AppVersionSheet from "./app-version-sheet";
import AppVersionsHeader from "./app-versions-header";
import AppVersionsTable from "./app-versions-table";
import AppVersionsToolbar from "./app-versions-toolbar";
import ChangeHistorySection from "./change-history-section";
import ConfirmActivateAppVersionDialog from "./confirm-activate-app-version-dialog";
import ConfirmDeleteAppVersionDialog from "./confirm-delete-app-version-dialog";
import ConfirmRaiseMinVersionDialog from "./confirm-raise-min-version-dialog";
import ConfirmToggleMaintenanceDialog from "./confirm-toggle-maintenance-dialog";
import PlatformSettingsForm from "./platform-settings-form";
import ReleaseHistorySheet from "./release-history-sheet";

interface IProps {
  platform: AppPlatform;
  onDirtyChange: (isDirty: boolean) => void;
}

type PlatformModalType =
  | "form"
  | "delete"
  | "activate"
  | "history"
  | "maintenance"
  | "raise-min";

export default function PlatformTab({ platform, onDirtyChange }: IProps) {
  const { config, isLoading: isConfigLoading } = useAppPlatformConfig(
    platform,
    true,
  );
  const [listingState, , updateListing] =
    useListingState<AppVersionListingState>(`app-versions.${platform}.listing`, {
      currentPage: 1,
      pageSize: env.defaultPageSize,
      search: "",
      status: "all",
      sortBy: "createdAt",
      sortOrder: "DESC",
    });
  const { currentPage, pageSize, search, status, sortBy, sortOrder } =
    listingState;
  const { handleSearchChange } = useListingSearch({ search, updateListing });
  const sorting = useMemo<SortingState>(
    () =>
      sortBy && sortOrder ? [{ id: sortBy, desc: sortOrder === "DESC" }] : [],
    [sortBy, sortOrder],
  );
  const params = useMemo<GetAppVersionsParams>(() => {
    const releaseStatus = toAppVersionStatus(status);

    return {
      page: currentPage,
      limit: pageSize,
      platform,
      sortBy: sortBy ?? "createdAt",
      sortOrder: sortOrder ?? "DESC",
      ...(search.trim() ? { search: search.trim() } : {}),
      ...(releaseStatus ? { status: releaseStatus } : {}),
    };
  }, [currentPage, pageSize, platform, search, sortBy, sortOrder, status]);
  const { appVersions, total, isLoading } = useAppVersions(params, true);
  const { appVersions: activeReleases } = useAppVersions(
    { platform, status: "ACTIVE" },
    true,
  );
  const activeRelease = activeReleases[0] ?? null;
  const hasActiveFilters = Boolean(search.trim()) || status !== "all";
  const { modal, openModal, setOpen, isOpen } = useModal<
    PlatformModalType,
    AppVersion | PlatformSettingsFormValues
  >();
  const {
    openModal: openPreviewModal,
    setOpen: setPreviewOpen,
    isOpen: isPreviewOpen,
  } = useModal<"preview">();
  const [pendingSettings, setPendingSettings] =
    useState<PlatformSettingsFormValues | null>(null);
  const [previewValues, setPreviewValues] =
    useState<PlatformSettingsFormValues | null>(null);
  const { isLoading: isSaving, updateAppPlatformConfig } =
    useUpdateAppPlatformConfig();

  const handleSortingChange: OnChangeFn<SortingState> = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      const active = next[0];

      updateListing(
        "sortBy",
        active ? (active.id as AppVersionSortBy) : "createdAt",
      );
      updateListing(
        "sortOrder",
        active ? (active.desc ? "DESC" : "ASC") : "DESC",
      );
      updateListing("currentPage", 1);
    },
    [sorting, updateListing],
  );

  const saveSettings = async (values: PlatformSettingsFormValues) => {
    await updateAppPlatformConfig({
      platform,
      payload: toUpdateAppPlatformConfigPayload(values),
    });
    setPendingSettings(null);
    setOpen(false);
  };

  if (isConfigLoading && !config) {
    return (
      <div className="flex flex-col gap-4">
        <BaseSkeleton variant="heading" />
        <BaseSkeleton variant="rect" className="h-48" />
      </div>
    );
  }

  if (!config) {
    return <NoData title="No platform settings" description="" />;
  }

  return (
    <div className="flex flex-col gap-4">
      <AppVersionsHeader
        onPreview={() => {
          const values =
            previewValues ?? toPreviewFromConfig(config, activeRelease);
          setPreviewValues(values);
          openPreviewModal("preview");
        }}
        onAddRelease={() => openModal("form")}
      />

      <PlatformSettingsForm
        platform={platform}
        config={config}
        activeReleaseVersion={activeRelease?.version}
        isSaving={isSaving}
        onDirtyChange={onDirtyChange}
        onValuesChange={setPreviewValues}
        onPreview={(values) => {
          setPreviewValues(values);
          openPreviewModal("preview");
        }}
        onToggleMaintenance={() => openModal("maintenance")}
        onSave={(values) => {
          void saveSettings(values);
        }}
        onRaiseMinimum={(values) => {
          setPendingSettings(values);
          openModal("raise-min");
        }}
      />

      <SectionWrapper title="Version Releases">
        <div className="flex flex-col gap-4 p-4">
          <AppVersionsToolbar
            search={search}
            status={status}
            onSearchChange={handleSearchChange}
            onStatusChange={(nextStatus) => {
              updateListing("status", nextStatus);
              updateListing("currentPage", 1);
            }}
          />
          <AppVersionsTable
            releases={appVersions}
            loading={isLoading}
            total={total}
            page={currentPage}
            pageSize={pageSize}
            onPageChange={(page) => updateListing("currentPage", page)}
            onPageSizeChange={(size) => updateListing("pageSize", size)}
            sorting={sorting}
            onSortingChange={handleSortingChange}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={() => {
              updateListing("search", "");
              updateListing("status", "all");
              updateListing("currentPage", 1);
            }}
            onEditRelease={(release) => openModal("form", release)}
            onActivateRelease={(release) => openModal("activate", release)}
            onViewHistory={(release) => openModal("history", release)}
            onDeleteRelease={(release) => openModal("delete", release)}
            onAddRelease={() => openModal("form")}
          />
        </div>
      </SectionWrapper>

      <ChangeHistorySection
        resource="app-platform-configs"
        resourceId={config.id}
        enabled
      />

      {isOpen("form") ? (
        <AppVersionSheet
          platform={platform}
          setOpen={setOpen}
          release={
            modal.data && "version" in modal.data && "id" in modal.data
              ? (modal.data as AppVersion)
              : null
          }
          minSupportedVersion={config.minSupportedVersion}
          storeUrl={config.storeUrl}
          onPreview={(values) => {
            setPreviewValues({
              ...toPreviewFromConfig(config, activeRelease),
              fallbackForceUpdateTitle: values.title,
              fallbackForceUpdateMessage: values.message,
              fallbackForceUpdateBadgeLabel: values.badgeLabel,
              fallbackUpdateButtonLabel: values.primaryButtonLabel,
            });
            openPreviewModal("preview");
          }}
        />
      ) : null}

      {isOpen("delete") && modal.data && "id" in modal.data ? (
        <ConfirmDeleteAppVersionDialog
          release={modal.data as AppVersion}
          setOpen={setOpen}
          onDeleted={() => {
            if (appVersions.length === 1 && currentPage > 1) {
              updateListing("currentPage", currentPage - 1);
            }
          }}
        />
      ) : null}

      {isOpen("activate") && modal.data && "id" in modal.data ? (
        <ConfirmActivateAppVersionDialog
          platform={platform}
          release={modal.data as AppVersion}
          activeRelease={activeRelease}
          minSupportedVersion={config.minSupportedVersion}
          storeUrl={config.storeUrl}
          setOpen={setOpen}
        />
      ) : null}

      {isOpen("history") && modal.data && "id" in modal.data ? (
        <ReleaseHistorySheet
          release={modal.data as AppVersion}
          setOpen={setOpen}
        />
      ) : null}

      {isOpen("maintenance") ? (
        <ConfirmToggleMaintenanceDialog
          platform={platform}
          config={config}
          setOpen={setOpen}
        />
      ) : null}

      {isOpen("raise-min") && pendingSettings ? (
        <ConfirmRaiseMinVersionDialog
          currentVersion={config.minSupportedVersion}
          nextVersion={pendingSettings.minSupportedVersion}
          setOpen={setOpen}
          isLoading={isSaving}
          onConfirm={() => {
            void saveSettings(pendingSettings);
          }}
        />
      ) : null}

      {isPreviewOpen("preview") ? (
        <AppVersionPreviewDialog
          setOpen={setPreviewOpen}
          updateTitle={
            previewValues?.fallbackForceUpdateTitle ||
            activeRelease?.title ||
            config.fallbackForceUpdateTitle
          }
          updateMessage={
            previewValues?.fallbackForceUpdateMessage ||
            activeRelease?.message ||
            config.fallbackForceUpdateMessage
          }
          updateBadgeLabel={
            previewValues?.fallbackForceUpdateBadgeLabel ||
            activeRelease?.badgeLabel ||
            config.fallbackForceUpdateBadgeLabel
          }
          updateButtonLabel={
            previewValues?.fallbackUpdateButtonLabel ||
            activeRelease?.primaryButtonLabel ||
            config.fallbackUpdateButtonLabel
          }
          maintenanceTitle={
            previewValues?.maintenanceTitle || config.maintenanceTitle
          }
          maintenanceMessage={
            previewValues?.maintenanceMessage || config.maintenanceMessage
          }
          maintenanceRetryButtonLabel={
            previewValues?.maintenanceRetryButtonLabel ||
            config.maintenanceRetryButtonLabel
          }
          maintenanceCloseButtonLabel={
            previewValues?.maintenanceCloseButtonLabel ||
            config.maintenanceCloseButtonLabel
          }
          maintenanceEndLabel={
            previewValues?.maintenanceEndLabel || config.maintenanceEndLabel
          }
          maintenanceEndAt={
            previewValues?.maintenanceEndAt || config.maintenanceEndAt
          }
        />
      ) : null}
    </div>
  );
}
