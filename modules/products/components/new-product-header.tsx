"use client";

import PageBreadcrumb from "@/components/common/page-breadcrumb";
import { PRODUCT_STEP_FORM_ID } from "@/modules/products/components/product-form-tabs";
import PageTitle from "@/components/common/page-title";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ACTION_BUTTON_CLASS_NAME =
  "h-7 w-auto shrink-0 cursor-pointer items-center justify-center rounded-lg px-2.5 text-xs disabled:cursor-not-allowed";

interface IProps {
  isSaving: boolean;
  showBack?: boolean;
  saveLabel?: string;
  title?: string;
  onCancel: () => void;
  onBack: () => void;
}

export default function NewProductHeader({
  isSaving,
  showBack = false,
  saveLabel = "Save",
  title = "Add Product",
  onCancel,
  onBack,
}: IProps) {
  return (
    <div className="sticky top-0 z-20 flex items-start justify-between gap-2 border-b border-border bg-card px-3 pt-3 pb-2 sm:gap-3 sm:px-6 sm:pt-5 sm:pb-4">
      <div className="min-w-0 flex-1">
        <div className="sm:hidden">
          <PageBreadcrumb
            className="flex-nowrap overflow-hidden text-[11px] leading-4"
            items={[{ label: "Products" }, { label: title }]}
          />
        </div>
        <div className="hidden sm:block">
          <PageBreadcrumb
            items={[
              { label: "Catalog" },
              { label: "Products" },
              { label: title },
            ]}
          />
        </div>
        <PageTitle className="mt-1 sm:mt-2" title={title} />
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Button
          type="button"
          size="sm"
          disabled={isSaving}
          className={cn(
            ACTION_BUTTON_CLASS_NAME,
            "border border-border bg-background capitalize text-foreground shadow-none hover:bg-muted",
          )}
          onClick={showBack ? onBack : onCancel}
        >
          {showBack ? "Back" : "Cancel"}
        </Button>
        <Button
          type="submit"
          form={PRODUCT_STEP_FORM_ID}
          size="sm"
          isLoading={isSaving}
          disabled={isSaving}
          className={cn(
            ACTION_BUTTON_CLASS_NAME,
            "bg-brand-primary capitalize text-white hover:bg-brand-primary/90",
          )}
        >
          {saveLabel}
        </Button>
      </div>
    </div>
  );
}
