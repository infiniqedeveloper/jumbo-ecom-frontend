"use client";

import StatusCountFilters from "@/components/common/status-count-filters";
import type { AppVersionsTab } from "@/types/app-versions";

interface IProps {
  value: AppVersionsTab;
  onChange: (value: AppVersionsTab) => void;
}

export default function AppVersionsTabs({ value, onChange }: IProps) {
  return (
    <StatusCountFilters
      ariaLabel="App versions"
      className="max-w-full shrink-0 self-start sm:w-fit"
      value={value}
      onChange={onChange}
      options={[
        { value: "android", label: "Android" },
        { value: "ios", label: "iOS" },
        { value: "history", label: "History" },
      ]}
    />
  );
}
