"use client";

import { useCallback, useMemo } from "react";

import { useListingState } from "@/contexts/listing-context";
import { useModal } from "@/hooks/use-modal";
import { env } from "@/lib/config";
import { useAppVersions } from "@/modules/app-versions/hooks/use-app-versions";
import type {
  AppVersion,
  AppVersionListingState,
  AppVersionPlatform,
  GetAppVersionsParams,
} from "@/types/app-versions";

import AddReleaseButton from "./add-release-button";
import AppVersionSheet from "./app-version-sheet";
import AppVersionsTable from "./app-versions-table";
import ConfirmDeleteAppVersionDialog from "./confirm-delete-app-version-dialog";

interface IProps {
  platform: AppVersionPlatform;
  enabled: boolean;
}

export default function AppVersionsReleasesPanel({
  platform,
  enabled,
}: IProps) {
  const [listingState, , updateListing] =
    useListingState<AppVersionListingState>(`app-versions.${platform}.listing`, {
      currentPage: 1,
      pageSize: env.defaultPageSize,
    });
  const { currentPage, pageSize } = listingState;
  const params = useMemo<GetAppVersionsParams>(
    () => ({
      platform,
      page: currentPage,
      limit: pageSize,
      sortBy: "createdAt",
      sortOrder: "DESC",
    }),
    [currentPage, pageSize, platform],
  );
  const { appVersions, total, isLoading } = useAppVersions(params, enabled);
  const { modal, openModal, setOpen, isOpen } = useModal<
    "form" | "delete",
    AppVersion
  >();

  const handleDeleted = useCallback(() => {
    if (appVersions.length === 1 && currentPage > 1) {
      updateListing("currentPage", currentPage - 1);
    }
  }, [appVersions.length, currentPage, updateListing]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <AddReleaseButton onClick={() => openModal("form")} />
      </div>
      <AppVersionsTable
        platform={platform}
        appVersions={appVersions}
        loading={isLoading}
        total={total}
        page={currentPage}
        pageSize={pageSize}
        onPageChange={(page) => updateListing("currentPage", page)}
        onPageSizeChange={(size) => updateListing("pageSize", size)}
        onEditAppVersion={(appVersion) => openModal("form", appVersion)}
        onDeleteAppVersion={(appVersion) => openModal("delete", appVersion)}
        onAddRelease={() => openModal("form")}
      />
      {isOpen("form") ? (
        <AppVersionSheet
          setOpen={setOpen}
          platform={platform}
          appVersion={modal.data}
        />
      ) : null}
      {isOpen("delete") && modal.data ? (
        <ConfirmDeleteAppVersionDialog
          appVersion={modal.data}
          setOpen={setOpen}
          onDeleted={handleDeleted}
        />
      ) : null}
    </div>
  );
}
