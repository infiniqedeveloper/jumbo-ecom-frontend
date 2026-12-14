"use client";

import { useRef, useState } from "react";
import { GripVertical, Plus, Trash2 } from "lucide-react";
import {
  useFieldArray,
  useWatch,
  type Control,
  type FieldErrors,
  type UseFormRegister,
} from "react-hook-form";

import ActionButton from "@/components/common/action-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMediaQuery } from "@/hooks/use-media-query";
import ProductVariationValueRow from "@/modules/products/components/product-variation-value-row";
import type { ProductVariationsFormValues } from "@/modules/products/helpers/validation-schemas";

const FIELD_CLASS_NAME = "h-7 min-h-7 w-full px-2 text-xs";

interface IProps {
  index: number;
  control: Control<ProductVariationsFormValues>;
  register: UseFormRegister<ProductVariationsFormValues>;
  errors: FieldErrors<ProductVariationsFormValues>;
  onRemove: () => void;
  disabled?: boolean;
  isDragging?: boolean;
  isDropTarget?: boolean;
  onDragStart?: () => void;
  onDragEnd?: () => void;
  onDragOver?: () => void;
  onDrop?: () => void;
}

export default function ProductVariationAttributeCard({
  index,
  control,
  register,
  errors,
  onRemove,
  disabled = false,
  isDragging = false,
  isDropTarget = false,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
}: IProps) {
  const { fields, append, remove, move } = useFieldArray({
    control,
    name: `attributes.${index}.values`,
  });
  const [draggedValueId, setDraggedValueId] = useState<string | null>(null);
  const [overValueId, setOverValueId] = useState<string | null>(null);
  const values = useWatch({
    control,
    name: `attributes.${index}.values`,
  });
  const nameError = errors.attributes?.[index]?.name?.message;
  const valuesError = errors.attributes?.[index]?.values?.message;
  const cardRef = useRef<HTMLDivElement>(null);
  const canSort = useMediaQuery("(min-width: 640px)");

  return (
    <div
      ref={cardRef}
      className={`rounded-lg border p-2.5 sm:p-3 md:p-4 ${
        isDropTarget
          ? "border-brand-primary bg-brand-primary/5"
          : "border-border"
      } ${isDragging ? "border-dashed border-brand-primary bg-muted/50" : ""}`}
      onDragOver={(event) => {
        if (!canSort) return;
        if (
          Array.from(event.dataTransfer.types).includes(
            "application/x-variation-value",
          )
        ) {
          event.preventDefault();
          return;
        }

        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        onDragOver?.();
      }}
      onDrop={(event) => {
        if (!canSort) return;
        event.preventDefault();
        if (
          Array.from(event.dataTransfer.types).includes(
            "application/x-variation-value",
          )
        ) {
          return;
        }

        onDrop?.();
      }}
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          draggable={canSort && !disabled}
          aria-label="Reorder Attribute"
          disabled={disabled}
          className="hidden size-7 shrink-0 cursor-grab items-center justify-center rounded-md text-muted-foreground active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-60 sm:inline-flex"
          onDragStart={(event) => {
            if (!canSort) return;
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData(
              "application/x-variation-attribute",
              String(index),
            );
            event.dataTransfer.setData("text/plain", String(index));
            if (cardRef.current) {
              const rect = cardRef.current.getBoundingClientRect();
              event.dataTransfer.setDragImage(
                cardRef.current,
                event.clientX - rect.left,
                event.clientY - rect.top,
              );
            }
            onDragStart?.();
          }}
          onDragEnd={() => onDragEnd?.()}
        >
          <GripVertical className="size-3.5 sm:size-4" aria-hidden="true" />
        </button>
        <div className="min-w-0 flex-1 sm:w-56 sm:flex-none">
          <Input
            size="xs"
            maxLength={100}
            placeholder="e.g., Grade"
            disabled={disabled}
            className={FIELD_CLASS_NAME}
            {...register(`attributes.${index}.name`)}
          />
          {nameError ? (
            <p className="mt-1 text-[11px] font-medium text-destructive sm:text-xs">{nameError}</p>
          ) : null}
        </div>
        <p className="hidden h-7 items-center text-xs text-muted-foreground sm:flex">
          Customer picks one value
        </p>
        <ActionButton
          icon={Trash2}
          shape="rounded"
          variant="ghost"
          size="sm"
          tooltip="Remove Attribute"
          aria-label="Remove Attribute"
          disabled={disabled}
          onClick={onRemove}
          className="ml-auto size-7 bg-transparent text-foreground hover:bg-transparent hover:text-destructive"
          iconClassName="size-3.5"
        />
      </div>
      <p className="mt-1 text-xs text-muted-foreground sm:hidden">
        Customer picks one value
      </p>

      <div className="mt-3 hidden items-center gap-2 sm:mt-4 sm:flex">
        <span className="size-7 shrink-0" aria-hidden="true" />
        <p className="w-44 shrink-0 text-xs font-medium capitalize text-muted-foreground">
          Value
        </p>
        <p className="min-w-0 text-xs font-medium capitalize text-muted-foreground">
          Extra Price (₹ Per Customer Buy Unit = Bhari)
        </p>
      </div>

      <div className="mt-2 flex flex-col gap-1.5 sm:gap-2">
        {fields.map((field, valueIndex) => (
          <ProductVariationValueRow
            key={field.id}
            attributeIndex={index}
            valueIndex={valueIndex}
            isNew={Boolean(values?.[valueIndex]?.isNew)}
            register={register}
            errors={errors}
            disabled={disabled}
            onRemove={() => remove(valueIndex)}
            isDragging={draggedValueId === field.id}
            isDropTarget={
              overValueId === field.id && draggedValueId !== field.id
            }
            onDragStart={() => {
              if (!canSort || disabled) return;
              setDraggedValueId(field.id);
            }}
            onDragEnd={() => {
              setDraggedValueId(null);
              setOverValueId(null);
            }}
            onDragOver={() => {
              if (!canSort || !draggedValueId || draggedValueId === field.id) return;
              setOverValueId((current) =>
                current === field.id ? current : field.id,
              );

              const from = fields.findIndex(
                (item) => item.id === draggedValueId,
              );
              const to = fields.findIndex((item) => item.id === field.id);

              if (from >= 0 && to >= 0 && from !== to) move(from, to);
            }}
            onDrop={() => {
              if (!canSort || !draggedValueId || draggedValueId === field.id) {
                setDraggedValueId(null);
                setOverValueId(null);
                return;
              }

              const from = fields.findIndex(
                (item) => item.id === draggedValueId,
              );
              const to = fields.findIndex((item) => item.id === field.id);

              if (from >= 0 && to >= 0) move(from, to);

              setDraggedValueId(null);
              setOverValueId(null);
            }}
          />
        ))}
      </div>
      {typeof valuesError === "string" ? (
        <p className="mt-2 text-[11px] font-medium text-destructive sm:text-xs">{valuesError}</p>
      ) : null}

      <Button
        type="button"
        size="xs"
        disabled={disabled}
        className="mt-3 h-7 w-auto cursor-pointer rounded-md border border-border bg-background px-2 text-xs capitalize text-foreground shadow-none hover:bg-muted disabled:cursor-not-allowed sm:ml-9"
        onClick={() =>
          append({ value: "", adjustmentAmount: 0, isNew: true })
        }
      >
        <Plus className="size-3.5" aria-hidden="true" />
        Add Value
      </Button>
    </div>
  );
}
