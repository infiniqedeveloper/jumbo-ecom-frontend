"use client";

import { ListPlus } from "lucide-react";
import { useFieldArray, type Control, type FieldErrors, type UseFormRegister } from "react-hook-form";

import SectionWrapper from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import ProductSpecRow from "@/modules/products/components/product-spec-row";
import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";

interface IProps {
  register: UseFormRegister<ProductDetailsFormValues>;
  control: Control<ProductDetailsFormValues>;
  errors: FieldErrors<ProductDetailsFormValues>;
  disabled?: boolean;
}

export default function ProductSpecificationSection({
  register,
  control,
  errors,
  disabled = false,
}: IProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "specHighlights",
  });

  return (
    <SectionWrapper
      title="Specification"
      icon={ListPlus}
      action={
        <Button
          type="button"
          size="sm"
          disabled={disabled}
          className="h-7 w-auto cursor-pointer rounded-lg border border-border bg-background px-2.5 text-xs text-foreground shadow-none hover:bg-muted disabled:cursor-not-allowed"
          onClick={() => append({ label: "", value: "" })}
        >
          Add
        </Button>
      }
    >
      <div className="flex flex-col gap-4 p-4">
        {fields.length === 0 ? (
          <p className="text-xs text-muted-foreground sm:text-sm">
            No specifications yet.
          </p>
        ) : (
          fields.map((field, index) => (
            <ProductSpecRow
              key={field.id}
              index={index}
              register={register}
              errors={errors}
              disabled={disabled}
              onRemove={() => remove(index)}
            />
          ))
        )}
      </div>
    </SectionWrapper>
  );
}
