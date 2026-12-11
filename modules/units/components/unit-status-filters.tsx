"use client";

import StatusCountFilters from "@/components/common/status-count-filters";
import { useUnitStatistics } from "@/modules/units/hooks/use-unit-statistics";
import type { UnitStatusFilter } from "@/types/units";

interface IProps {
  value: UnitStatusFilter;
  onChange: (value: UnitStatusFilter) => void;
}

export default function UnitStatusFilters({ value, onChange }: IProps) {
  const { statistics } = useUnitStatistics();

  return (
    <StatusCountFilters
      ariaLabel="Unit status"
      value={value}
      onChange={onChange}
      options={[
        { value: "all", label: "All", count: statistics?.total },
        { value: "active", label: "Active", count: statistics?.active },
        { value: "inactive", label: "Inactive", count: statistics?.inactive },
      ]}
    />
  );
}
