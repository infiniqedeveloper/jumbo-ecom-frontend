"use client";

import CustomSelect from "@/components/common/custom-select";
import type {
  AppVersionHistoryActionFilter,
  AppVersionHistoryPlatformFilter,
} from "@/types/app-versions";

const PLATFORM_OPTIONS = [
  { label: "All", value: "all" },
  { label: "Android", value: "android" },
  { label: "iOS", value: "ios" },
  { label: "Global", value: "global" },
];

const ACTION_OPTIONS = [
  { label: "All", value: "all" },
  { label: "Created", value: "CREATE" },
  { label: "Edited", value: "UPDATE" },
  { label: "Deleted", value: "DELETE" },
  { label: "Status Changes", value: "STATUS" },
];

interface IProps {
  platform: AppVersionHistoryPlatformFilter;
  action: AppVersionHistoryActionFilter;
  onPlatformChange: (value: AppVersionHistoryPlatformFilter) => void;
  onActionChange: (value: AppVersionHistoryActionFilter) => void;
}

export default function AppVersionHistoryToolbar({
  platform,
  action,
  onPlatformChange,
  onActionChange,
}: IProps) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
      <div className="w-full min-w-0 sm:w-[180px]">
        <CustomSelect
          size="xs"
          isSearchable={false}
          options={PLATFORM_OPTIONS}
          value={platform}
          onValueChange={(value) =>
            onPlatformChange(
              (value as AppVersionHistoryPlatformFilter | null) ?? "all",
            )
          }
          placeholder="Platform"
        />
      </div>
      <div className="w-full min-w-0 sm:w-[200px]">
        <CustomSelect
          size="xs"
          isSearchable={false}
          options={ACTION_OPTIONS}
          value={action}
          onValueChange={(value) =>
            onActionChange(
              (value as AppVersionHistoryActionFilter | null) ?? "all",
            )
          }
          placeholder="Action"
        />
      </div>
    </div>
  );
}
