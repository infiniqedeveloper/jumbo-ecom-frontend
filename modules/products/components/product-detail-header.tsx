"use client";

import { Pencil } from "lucide-react";

import BackButton from "@/components/common/back-button";
import PageBreadcrumb from "@/components/common/page-breadcrumb";
import { Button } from "@/components/ui/button";
import ProductDetailStatusBadge from "@/modules/products/components/product-detail-status-badge";

interface IProps {
  title: string;
  isActive: boolean;
  onEdit: () => void;
}

export default function ProductDetailHeader({
  title,
  isActive,
  onEdit,
}: IProps) {
  return (
    <div className="flex items-start justify-between gap-3 sm:gap-4">
      <div className="flex min-w-0 flex-1 items-start gap-2">
        <BackButton className="mt-0.5 shrink-0" />
        <div className="min-w-0 flex-1">
          <PageBreadcrumb
            className="flex-nowrap overflow-hidden text-[11px] leading-4 sm:flex-wrap sm:text-sm"
            items={[
              { label: "Catalog" },
              { label: "Products", href: "/catalog/products" },
              { label: title },
            ]}
          />
          <div className="mt-2 flex min-w-0 flex-wrap items-center gap-2 sm:gap-2.5">
            <h1 className="min-w-0 text-lg font-semibold tracking-tight break-words text-foreground sm:text-xl lg:text-2xl">
              {title}
            </h1>
            <ProductDetailStatusBadge isActive={isActive} />
          </div>
        </div>
      </div>
      <Button
        type="button"
        size="sm"
        onClick={onEdit}
        aria-label="Edit Product"
        className="size-9 shrink-0 cursor-pointer gap-2 rounded-lg bg-brand-primary px-0 text-sm text-white hover:bg-brand-primary/90 sm:h-9 sm:w-auto sm:px-3.5"
      >
        <Pencil className="size-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Edit Product</span>
      </Button>
    </div>
  );
}
