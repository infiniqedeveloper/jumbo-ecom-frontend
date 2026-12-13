"use client";

import PageBreadcrumb from "@/components/common/page-breadcrumb";
import PageTitle from "@/components/common/page-title";

import NewProductButton from "./new-product-button";

interface IProps {
  onAddProduct: () => void;
}

export default function ProductsHeader({ onAddProduct }: IProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 flex-1">
        <PageBreadcrumb
          items={[{ label: "Catalog" }, { label: "Products" }]}
        />
        <PageTitle
          className="mt-2"
          title="Products"
          description="Manage the products shown in the catalog, including price, stock, and variations."
        />
      </div>
      <NewProductButton onClick={onAddProduct} />
    </div>
  );
}
