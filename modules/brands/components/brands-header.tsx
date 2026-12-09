"use client";

import PageBreadcrumb from "@/components/common/page-breadcrumb";
import PageTitle from "@/components/common/page-title";

import NewBrandButton from "./new-brand-button";

interface IProps {
  onAddBrand: () => void;
}

export default function BrandsHeader({ onAddBrand }: IProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 flex-1">
        <PageBreadcrumb items={[{ label: "Catalog" }, { label: "Brands" }]} />
        <PageTitle
          className="mt-2"
          title="Brands"
          description="Group products for the app's brand list. Variations are set on each product."
        />
      </div>
      <NewBrandButton onClick={onAddBrand} />
    </div>
  );
}
