"use client";

import { useFormContext, useWatch } from "react-hook-form";

import InputWrapper from "@/components/common/input-wrapper";
import ProductFilterConfigAttributeRow from "@/modules/product-filter-configs/components/product-filter-config-attribute-row";
import type { ProductFilterConfigFormValues } from "@/modules/product-filter-configs/helpers/validation-schemas";

interface IProps {
  attributeNames: string[];
  isLoading: boolean;
}

export default function ProductFilterConfigAttributes({
  attributeNames,
  isLoading,
}: IProps) {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<ProductFilterConfigFormValues>();
  const items = useWatch({ control, name: "items" }) ?? [];
  const selected = new Set(
    items.map((item) => item.attributeName.trim().toLowerCase()),
  );
  const available = attributeNames.filter(
    (name) => !selected.has(name.trim().toLowerCase()),
  );

  const moveItem = (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= items.length) return;

    const next = [...items];
    const [current] = next.splice(index, 1);
    next.splice(nextIndex, 0, current);
    setValue("items", next, { shouldValidate: true });
  };

  return (
    <InputWrapper
      label="Variation attributes *"
      error={errors.items?.message}
      helperText="Only enabled attributes appear on the product listing, in this order."
    >
      <div className="flex flex-col gap-3">
        {items.map((item, index) => (
          <ProductFilterConfigAttributeRow
            key={item.attributeName}
            attributeName={item.attributeName}
            isActive={item.isActive}
            canMoveUp={index > 0}
            canMoveDown={index < items.length - 1}
            onToggle={(isActive) => {
              const next = items.map((entry, entryIndex) =>
                entryIndex === index ? { ...entry, isActive } : entry,
              );
              setValue("items", next, { shouldValidate: true });
            }}
            onMoveUp={() => moveItem(index, -1)}
            onMoveDown={() => moveItem(index, 1)}
            onRemove={() => {
              setValue(
                "items",
                items.filter((_, entryIndex) => entryIndex !== index),
                { shouldValidate: true },
              );
            }}
          />
        ))}
        {isLoading ? (
          <p className="text-sm text-muted-foreground">Loading attributes...</p>
        ) : available.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {available.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  setValue(
                    "items",
                    [...items, { attributeName: name, isActive: true }],
                    { shouldValidate: true },
                  );
                }}
                className="cursor-pointer rounded-lg border border-border bg-background px-3 py-1.5 text-sm text-foreground hover:bg-muted"
              >
                Add {name}
              </button>
            ))}
          </div>
        ) : items.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No variation attributes are available for this selection.
          </p>
        ) : null}
      </div>
    </InputWrapper>
  );
}
