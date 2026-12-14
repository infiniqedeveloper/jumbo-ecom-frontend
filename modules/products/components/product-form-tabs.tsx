"use client";

import type { ReactNode } from "react";

import ChevronStepper from "@/components/common/chevron-stepper";

export type ProductFormTab = "details" | "variations" | "conversion";

export const PRODUCT_STEP_FORM_ID = "product-step-form";

export const PRODUCT_FORM_STEPS: ProductFormTab[] = [
  "details",
  "variations",
  "conversion",
];

interface IProps {
  value: ProductFormTab;
  unlockedIndex: number;
  variationsCount?: number;
  children?: ReactNode;
}

export default function ProductFormTabs({
  value,
  unlockedIndex,
  variationsCount,
  children,
}: IProps) {
  const currentIndex = PRODUCT_FORM_STEPS.indexOf(value);
  const variationsDescription =
    typeof variationsCount === "number" && variationsCount > 0
      ? `${variationsCount} variations`
      : "Sizes and options";

  return (
    <ChevronStepper
      ariaLabel="Product sections"
      value={value}
      readOnly
      onChange={() => undefined}
      steps={[
        {
          value: "details",
          label: "Details",
          description: "Category, name and images",
          completed: currentIndex !== 0 && unlockedIndex >= 0,
        },
        {
          value: "variations",
          label: "Variations",
          description: variationsDescription,
          disabled: unlockedIndex < 1,
          completed: currentIndex !== 1 && unlockedIndex >= 1,
        },
        {
          value: "conversion",
          label: "Conversion",
          description: "Units and rate",
          disabled: unlockedIndex < 2,
          completed: currentIndex !== 2 && unlockedIndex >= 2,
        },
      ]}
    >
      {children}
    </ChevronStepper>
  );
}
