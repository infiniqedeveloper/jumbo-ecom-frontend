"use client";

import { Controller, useFormContext, useWatch } from "react-hook-form";

import CustomSelect from "@/components/common/custom-select";
import InputWrapper from "@/components/common/input-wrapper";
import ProductBrandSelect from "@/modules/products/components/product-brand-select";
import ProductCategorySelect from "@/modules/products/components/product-category-select";
import type { ProductFilterConfigFormValues } from "@/modules/product-filter-configs/helpers/validation-schemas";

interface IProps {
  isEditing: boolean;
  selectedCategory?: { id: string; name: string } | null;
  selectedBrand?: { id: string; name: string } | null;
}

export default function ProductFilterConfigScopeFields({
  isEditing,
  selectedCategory,
  selectedBrand,
}: IProps) {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<ProductFilterConfigFormValues>();
  const scopeType = useWatch({ control, name: "scopeType" });

  return (
    <div className="flex flex-col gap-5">
      <InputWrapper label="Applies to *" error={errors.scopeType?.message}>
        <Controller
          control={control}
          name="scopeType"
          render={({ field }) => (
            <CustomSelect
              size="sm"
              overlayLayer="dialog"
              value={field.value}
              disabled={isEditing}
              placeholder="e.g., Category"
              options={[
                { value: "category", label: "Category" },
                { value: "brand", label: "Brand" },
              ]}
              onValueChange={(value) => {
                field.onChange(value ?? "category");
                setValue("categoryId", "");
                setValue("brandId", "");
                setValue("items", []);
              }}
            />
          )}
        />
      </InputWrapper>
      {scopeType === "category" ? (
        <InputWrapper label="Category *" error={errors.categoryId?.message}>
          <Controller
            control={control}
            name="categoryId"
            render={({ field }) => (
              <ProductCategorySelect
                value={field.value}
                disabled={isEditing}
                overlayLayer="dialog"
                selectedOption={
                  selectedCategory
                    ? { value: selectedCategory.id, label: selectedCategory.name }
                    : null
                }
                onChange={(value) => {
                  field.onChange(value);
                  setValue("items", []);
                }}
              />
            )}
          />
        </InputWrapper>
      ) : (
        <InputWrapper label="Brand *" error={errors.brandId?.message}>
          <Controller
            control={control}
            name="brandId"
            render={({ field }) => (
              <ProductBrandSelect
                value={field.value}
                disabled={isEditing}
                overlayLayer="dialog"
                selectedOption={
                  selectedBrand
                    ? { value: selectedBrand.id, label: selectedBrand.name }
                    : null
                }
                onChange={(value) => {
                  field.onChange(value);
                  setValue("items", []);
                }}
              />
            )}
          />
        </InputWrapper>
      )}
    </div>
  );
}
