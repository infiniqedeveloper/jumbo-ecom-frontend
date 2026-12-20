"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useFieldArray, type Control, type FieldErrors, type UseFormRegister } from "react-hook-form";

import { Button } from "@/components/ui/button";
import ProductVariationAttributeCard from "@/modules/products/components/product-variation-attribute-card";
import type { ProductVariationsFormValues } from "@/modules/products/helpers/validation-schemas";

interface IProps {
  control: Control<ProductVariationsFormValues>;
  register: UseFormRegister<ProductVariationsFormValues>;
  errors: FieldErrors<ProductVariationsFormValues>;
  disabled?: boolean;
  onSave: () => void;
}

export default function ProductVariationAttributes({
  control,
  register,
  errors,
  disabled = false,
  onSave,
}: IProps) {
  const { fields, append, remove, move } = useFieldArray({
    control,
    name: "attributes",
  });
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);

  return (
    <section className="min-w-0 rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
        <h2 className="text-sm font-semibold capitalize text-foreground sm:text-base">
          Variation Attributes
        </h2>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            disabled={disabled}
            className="h-7 w-auto cursor-pointer rounded-md border border-border bg-background px-2 text-xs capitalize text-foreground shadow-none hover:bg-muted disabled:cursor-not-allowed"
            onClick={() =>
              append({
                name: "",
                values: [{ value: "", adjustmentAmount: 0, isNew: true }],
              })
            }
          >
            <Plus className="size-3.5" aria-hidden="true" />
            Add Attribute
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={disabled}
            className="h-7 w-auto cursor-pointer rounded-md bg-brand-primary px-2 text-xs capitalize text-white hover:bg-brand-primary/90 disabled:cursor-not-allowed"
            onClick={onSave}
          >
            Save
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 p-2.5 sm:gap-3 sm:p-4">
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
