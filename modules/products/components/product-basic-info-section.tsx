"use client";

import {
  Controller,
  type Control,
  type FieldErrors,
  type UseFormRegister,
} from "react-hook-form";
import { Info } from "lucide-react";

import InputWrapper from "@/components/common/input-wrapper";
import SectionWrapper from "@/components/common/section-wrapper";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ProductBrandSelect from "@/modules/products/components/product-brand-select";
import ProductCategorySelect from "@/modules/products/components/product-category-select";
import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";

const FIELD_CLASS_NAME =
  "h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm";

interface IProps {
  register: UseFormRegister<ProductDetailsFormValues>;
  control: Control<ProductDetailsFormValues>;
  errors: FieldErrors<ProductDetailsFormValues>;
  disabled?: boolean;
}

export default function ProductBasicInfoSection({
  register,
  control,
  errors,
  disabled = false,
}: IProps) {
  return (
    <SectionWrapper title="Basic Info" icon={Info}>
      <div className="grid gap-4 p-4 sm:grid-cols-3">
        <InputWrapper label="Name *" error={errors.name?.message}>
          <Input
            size="sm"
            maxLength={255}
            placeholder="e.g., TMT Bar 12mm"
            disabled={disabled}
            className={FIELD_CLASS_NAME}
            {...register("name")}
          />
        </InputWrapper>
        <InputWrapper label="Category *" error={errors.categoryId?.message}>
          <Controller
            name="categoryId"
            control={control}
            render={({ field }) => (
              <ProductCategorySelect
                value={field.value}
                onChange={field.onChange}
                disabled={disabled}
              />
            )}
          />
        </InputWrapper>
        <InputWrapper label="Brand" error={errors.brandId?.message}>
          <Controller
            name="brandId"
            control={control}
            render={({ field }) => (
              <ProductBrandSelect
                value={field.value}
                onChange={field.onChange}
                disabled={disabled}
              />
            )}
          />
        </InputWrapper>
        <InputWrapper label="Rate *" error={errors.rate?.message}>
          <Input
            size="sm"
            type="number"
            min={0}
            placeholder="e.g., 55000"
            disabled={disabled}
            className={FIELD_CLASS_NAME}
            {...register("rate", {
              setValueAs: (value) =>
                value === "" || value === null ? null : Number(value),
            })}
          />
        </InputWrapper>
        <InputWrapper label="MRP" error={errors.mrp?.message}>
          <Input
            size="sm"
            type="number"
            min={0}
            placeholder="e.g., 62000"
            disabled={disabled}
            className={FIELD_CLASS_NAME}
            {...register("mrp", {
              setValueAs: (value) =>
                value === "" || value === null ? null : Number(value),
            })}
          />
        </InputWrapper>
        <InputWrapper
          label="Short Description"
          error={errors.shortDescription?.message}
          className="sm:col-span-3"
        >
          <Textarea
            size="sm"
            maxLength={500}
            placeholder="e.g., High-grade TMT for construction."
            disabled={disabled}
            className="min-h-14 resize-y px-2 py-1 text-xs sm:min-h-16 sm:px-3 sm:py-1.5 sm:text-sm"
            {...register("shortDescription")}
          />
        </InputWrapper>
      </div>
    </SectionWrapper>
  );
}
