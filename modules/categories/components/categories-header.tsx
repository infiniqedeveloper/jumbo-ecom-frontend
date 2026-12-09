"use client";

import PageBreadcrumb from "@/components/common/page-breadcrumb";
import PageTitle from "@/components/common/page-title";

import NewCategoryButton from "./new-category-button";

interface IProps {
  onAddCategory: () => void;
}

export default function CategoriesHeader({ onAddCategory }: IProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 flex-1">
        <PageBreadcrumb
          items={[{ label: "Catalog" }, { label: "Categories" }]}
        />
        <PageTitle
          className="mt-2"
          title="Categories"
          description="Group products for the app's category list. Variations are set on each product."
        />
      </div>
      <NewCategoryButton onClick={onAddCategory} />
    </div>
  );
}
