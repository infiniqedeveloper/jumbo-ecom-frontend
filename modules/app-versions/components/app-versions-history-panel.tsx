"use client";

import { useCallback, useMemo } from "react";

import { useListingState } from "@/contexts/listing-context";
import { env } from "@/lib/config";
import { useAppVersionHistory } from "@/modules/app-versions/hooks/use-app-version-history";
import type {
  AppVersionHistoryActionFilter,
  AppVersionHistoryListingState,
  AppVersionHistoryPlatformFilter,
  GetAppVersionHistoryParams,
} from "@/types/app-versions";

import AppVersionHistoryTable from "./app-version-history-table";
import AppVersionHistoryToolbar from "./app-version-history-toolbar";

interface IProps {
  enabled: boolean;
}

export default function AppVersionsHistoryPanel({ enabled }: IProps) {
  const [listingState, , updateListing] =
    useListingState<AppVersionHistoryListingState>(
      "app-versions.history.listing",
      {
        currentPage: 1,
        pageSize: env.defaultPageSize,
        platform: "all",
        action: "all",
      },
    );
  const { currentPage, pageSize, platform, action } = listingState;
  const params = useMemo<GetAppVersionHistoryParams>(() => {
    return {
      page: currentPage,
      limit: pageSize,
      sortBy: "createdAt",
      sortOrder: "DESC",
      ...(platform !== "all" ? { platform } : {}),
      ...(action !== "all" ? { action } : {}),
    };
  }, [action, currentPage, pageSize, platform]);
  const { history, total, isLoading } = useAppVersionHistory(params, enabled);
  const hasActiveFilters = platform !== "all" || action !== "all";

  const handlePlatformChange = useCallback(
    (nextPlatform: AppVersionHistoryPlatformFilter) => {
      updateListing("platform", nextPlatform);
      updateListing("currentPage", 1);
    },
    [updateListing],
  );

  const handleActionChange = useCallback(
    (nextAction: AppVersionHistoryActionFilter) => {
      updateListing("action", nextAction);
      updateListing("currentPage", 1);
    },
    [updateListing],
  );

  const handleResetFilters = useCallback(() => {
    updateListing("platform", "all");
    updateListing("action", "all");
    updateListing("currentPage", 1);
  }, [updateListing]);

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <AppVersionHistoryToolbar
        platform={platform}
        action={action}
        onPlatformChange={handlePlatformChange}
        onActionChange={handleActionChange}
      />
      <AppVersionHistoryTable
        history={history}
        loading={isLoading}
        total={total}
        page={currentPage}
        pageSize={pageSize}
        hasActiveFilters={hasActiveFilters}
        onPageChange={(page) => updateListing("currentPage", page)}
        onPageSizeChange={(size) => updateListing("pageSize", size)}
        onResetFilters={handleResetFilters}
      />
    </div>
  );
}
