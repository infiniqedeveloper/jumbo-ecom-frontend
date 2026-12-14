"use client";

import { Sparkles } from "lucide-react";
import {
  useFieldArray,
  type Control,
  type FieldErrors,
  type UseFormGetValues,
  type UseFormRegister,
  type UseFormSetValue,
} from "react-hook-form";

import SectionWrapper from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import ProductFeatureRow from "@/modules/products/components/product-feature-row";
import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";

interface IProps {
  register: UseFormRegister<ProductDetailsFormValues>;
  control: Control<ProductDetailsFormValues>;
  errors: FieldErrors<ProductDetailsFormValues>;
  getValues: UseFormGetValues<ProductDetailsFormValues>;
  setValue: UseFormSetValue<ProductDetailsFormValues>;
  disabled?: boolean;
}

export default function ProductFeatureHighlightsSection({
  register,
  control,
  errors,
  getValues,
  setValue,
  disabled = false,
}: IProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "featureHighlights",
  });

  return (
    <SectionWrapper
      title="Feature Highlights"
      icon={Sparkles}
      action={
        <Button
          type="button"
          size="sm"
          disabled={disabled}
          className="h-7 w-auto cursor-pointer rounded-lg border border-border bg-background px-2.5 text-xs text-foreground shadow-none hover:bg-muted disabled:cursor-not-allowed"
          onClick={() =>
            append({
              shortTitle: "",
              shortDescription: "",
              icon: null,
              iconUrl: "",
            })
          }
        >
          Add
        </Button>
      }
    >
      <div className="flex flex-col gap-4 p-4">
        {fields.length === 0 ? (
          <p className="text-xs text-muted-foreground sm:text-sm">
            No feature highlights yet.
          </p>
        ) : (
          fields.map((field, index) => (
            <ProductFeatureRow
              key={field.id}
              index={index}
              control={control}
              register={register}
              errors={errors}
              disabled={disabled}
              onRemove={() => {
                const item = getValues(`featureHighlights.${index}`);

                if (item?.id) {
                  setValue(
                    "removedFeatureHighlightIds",
                    [...getValues("removedFeatureHighlightIds"), item.id],
                    { shouldDirty: true },
                  );
                }

                remove(index);
              }}
            />
          ))
        )}
      </div>
    </SectionWrapper>
  );
}
