"use client";

import PageBreadcrumb from "@/components/common/page-breadcrumb";
import PageTitle from "@/components/common/page-title";

import NewUnitButton from "./new-unit-button";

interface IProps {
  onAddUnit: () => void;
}

export default function UnitsHeader({ onAddUnit }: IProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 flex-1">
        <PageBreadcrumb items={[{ label: "Catalog" }, { label: "Units" }]} />
        <PageTitle
          className="mt-2"
          title="Units"
          description="Set the units used when products are sold, such as coil, ton, or bag."
        />
      </div>
      <NewUnitButton onClick={onAddUnit} />
    </div>
  );
}
