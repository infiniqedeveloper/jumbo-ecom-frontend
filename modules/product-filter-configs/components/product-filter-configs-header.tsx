"use client";

import PageBreadcrumb from "@/components/common/page-breadcrumb";
import PageTitle from "@/components/common/page-title";

import NewProductFilterConfigButton from "./new-product-filter-config-button";

interface IProps {
  onAddConfig: () => void;
}

export default function ProductFilterConfigsHeader({ onAddConfig }: IProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 flex-1">
        <PageBreadcrumb
          items={[{ label: "Catalog" }, { label: "Product Filters" }]}
        />
        <PageTitle
          className="mt-2"
          title="Product Filters"
          description="Choose which variation attributes appear on the product listing for each category or brand."
        />
      </div>
      <NewProductFilterConfigButton onClick={onAddConfig} />
    </div>
  );
}
