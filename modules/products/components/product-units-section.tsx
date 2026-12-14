"use client";

import { useWatch, Controller, type Control, type FieldErrors, type UseFormRegister } from "react-hook-form";

import InputWrapper from "@/components/common/input-wrapper";
import ProductConversionRateField from "@/modules/products/components/product-conversion-rate-field";
import ProductUnitSelect from "@/modules/products/components/product-unit-select";
import { needsProductConversionRate } from "@/modules/products/helpers/product-units";
import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";

interface IProps {
  register: UseFormRegister<ProductDetailsFormValues>;
  control: Control<ProductDetailsFormValues>;
  errors: FieldErrors<ProductDetailsFormValues>;
  disabled?: boolean;
}

export default function ProductUnitsSection({
  register,
  control,
  errors,
  disabled = false,
}: IProps) {
  const [customerBuyUnitId, adSellUnitId] = useWatch({
    control,
    name: ["customerBuyUnitId", "adSellUnitId"],
  });
  const showConversionRate = needsProductConversionRate(
    customerBuyUnitId ?? "",
    adSellUnitId ?? "",
  );

  return (
    <aside className="h-fit rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-foreground sm:text-base">
          Units
        </h2>
        <span className="inline-flex items-center gap-1 rounded-full bg-brand-accent-light px-2 py-0.5 text-[10px] font-semibold tracking-wide text-foreground uppercase">
          <span className="size-1.5 rounded-full bg-brand-accent" aria-hidden="true" />
          AD sell unit internal
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-4">
        <InputWrapper
          label="Customer buy unit *"
          error={errors.customerBuyUnitId?.message}
        >
          <Controller
            name="customerBuyUnitId"
            control={control}
            render={({ field }) => (
              <ProductUnitSelect
                value={field.value}
                onChange={field.onChange}
                placeholder="e.g., Bhari (bh)"
                disabled={disabled}
              />
            )}
          />
        </InputWrapper>

        <InputWrapper
          label="AD sell unit *"
          error={errors.adSellUnitId?.message}
        >
          <Controller
            name="adSellUnitId"
            control={control}
            render={({ field }) => (
              <ProductUnitSelect
                value={field.value}
                onChange={field.onChange}
                placeholder="e.g., Ton (t)"
                disabled={disabled}
              />
            )}
          />
        </InputWrapper>
      </div>
      <ProductConversionRateField
        register={register}
        control={control}
        error={errors.conversionRate?.message}
        visible={showConversionRate}
        disabled={disabled}
      />
    </aside>
  );
}
