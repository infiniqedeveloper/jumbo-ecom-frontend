"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import {
  useFieldArray,
  type Control,
  type FieldErrors,
  type UseFormRegister,
  type UseFormSetValue,
} from "react-hook-form";

import { Button } from "@/components/ui/button";
import ProductVariationAttributeCard from "@/modules/products/components/product-variation-attribute-card";
import { createEmptyAttributeValue } from "@/modules/products/helpers/variation-attributes";
import type { ProductVariationsFormValues } from "@/modules/products/helpers/validation-schemas";

interface IProps {
  control: Control<ProductVariationsFormValues>;
  register: UseFormRegister<ProductVariationsFormValues>;
  setValue: UseFormSetValue<ProductVariationsFormValues>;
  errors: FieldErrors<ProductVariationsFormValues>;
  disabled?: boolean;
}

export default function ProductVariationAttributes({
  control,
  register,
  setValue,
  errors,
  disabled = false,
}: IProps) {
  const { fields, append, remove, move } = useFieldArray({
    control,
    name: "attributes",
  });
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);

  return (
    <section className="@container min-w-0 rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
        <h2 className="min-w-0 text-sm font-semibold capitalize break-words text-foreground sm:text-base">
          Variation Attributes
        </h2>
        <Button
          type="button"
          size="sm"
          disabled={disabled}
          className="h-7 w-auto shrink-0 cursor-pointer rounded-md border border-border bg-background px-2 text-xs capitalize text-foreground shadow-none hover:bg-muted disabled:cursor-not-allowed"
          onClick={() =>
            append({
              name: "",
              values: [createEmptyAttributeValue()],
            })
          }
        >
          <Plus className="size-3.5" aria-hidden="true" />
          Add Attribute
        </Button>
      </div>
      <div className="flex min-w-0 flex-col gap-2.5 p-2.5 sm:gap-3 sm:p-4">
        {typeof errors.attributes?.message === "string" ? (
          <p className="text-xs font-medium text-destructive">
            {errors.attributes.message}
          </p>
        ) : null}
        {fields.length === 0 ? (
          <p className="text-xs text-muted-foreground sm:text-sm">
            No attributes yet.
          </p>
        ) : (
          fields.map((field, index) => (
            <ProductVariationAttributeCard
              key={field.id}
              index={index}
              control={control}
              register={register}
              setValue={setValue}
              errors={errors}
              disabled={disabled}
              isDragging={draggedId === field.id}
              isDropTarget={overId === field.id && draggedId !== field.id}
              onRemove={() => remove(index)}
              onDragStart={() => {
                if (disabled) return;
                setDraggedId(field.id);
              }}
              onDragEnd={() => {
                setDraggedId(null);
                setOverId(null);
              }}
              onDragOver={() => {
                if (!draggedId || draggedId === field.id) return;
                setOverId((current) => (current === field.id ? current : field.id));

                const from = fields.findIndex((item) => item.id === draggedId);
                const to = fields.findIndex((item) => item.id === field.id);

                if (from >= 0 && to >= 0 && from !== to) move(from, to);
              }}
              onDrop={() => {
                if (!draggedId || draggedId === field.id) {
                  setDraggedId(null);
                  setOverId(null);
                  return;
                }

                const from = fields.findIndex((item) => item.id === draggedId);
                const to = fields.findIndex((item) => item.id === field.id);

                if (from >= 0 && to >= 0) move(from, to);

                setDraggedId(null);
                setOverId(null);
              }}
            />
          ))
        )}
      </div>
    </section>
  );
}
