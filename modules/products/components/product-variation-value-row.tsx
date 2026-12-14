"use client";

import { useRef } from "react";
import { GripVertical, Trash2 } from "lucide-react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

import ActionButton from "@/components/common/action-button";
import { Input } from "@/components/ui/input";
import { useMediaQuery } from "@/hooks/use-media-query";
import type { ProductVariationsFormValues } from "@/modules/products/helpers/validation-schemas";

const FIELD_CLASS_NAME = "h-7 min-h-7 px-2 text-xs";

interface IProps {
  attributeIndex: number;
  valueIndex: number;
  isNew: boolean;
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

export default function ProductVariationValueRow({
  attributeIndex,
  valueIndex,
  isNew,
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
  const valueError =
    errors.attributes?.[attributeIndex]?.values?.[valueIndex]?.value?.message;
  const amountError =
    errors.attributes?.[attributeIndex]?.values?.[valueIndex]?.adjustmentAmount
      ?.message;
  const rowRef = useRef<HTMLDivElement>(null);
  const canSort = useMediaQuery("(min-width: 640px)");

  return (
    <div
      ref={rowRef}
      className={`grid grid-cols-[minmax(0,1fr)_1.75rem] items-start gap-x-2 gap-y-1.5 rounded-md py-0.5 sm:grid-cols-[1.75rem_11rem_auto_1.75rem] sm:gap-y-1 ${
        isDropTarget ? "bg-brand-primary/5 ring-1 ring-brand-primary" : ""
      } ${isDragging ? "bg-muted/60 opacity-70" : ""}`}
      onDragOver={(event) => {
        if (!canSort) return;
        if (
          !Array.from(event.dataTransfer.types).includes(
            "application/x-variation-value",
          )
        ) {
          return;
        }

        event.preventDefault();
        event.stopPropagation();
        event.dataTransfer.dropEffect = "move";
        onDragOver?.();
      }}
      onDrop={(event) => {
        if (!canSort) return;
        if (
          !Array.from(event.dataTransfer.types).includes(
            "application/x-variation-value",
          )
        ) {
          return;
        }

        event.preventDefault();
        event.stopPropagation();
        onDrop?.();
      }}
    >
      <button
        type="button"
        draggable={canSort && !disabled}
        aria-label="Reorder Value"
        disabled={disabled}
        className="hidden size-7 shrink-0 cursor-grab items-center justify-center rounded-md text-muted-foreground active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-60 sm:col-start-1 sm:row-start-1 sm:inline-flex"
        onDragStart={(event) => {
          if (!canSort) return;
          event.stopPropagation();
          event.dataTransfer.effectAllowed = "move";
          event.dataTransfer.setData(
            "application/x-variation-value",
            String(valueIndex),
          );
          event.dataTransfer.setData("text/plain", String(valueIndex));
          if (rowRef.current) {
            const rect = rowRef.current.getBoundingClientRect();
            event.dataTransfer.setDragImage(
              rowRef.current,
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
      <div className="col-start-1 row-start-1 min-w-0 sm:col-start-2 sm:w-44">
        <p className="mb-1 text-xs font-medium capitalize text-muted-foreground sm:hidden">
          Value
        </p>
        <Input
          size="xs"
          maxLength={100}
          placeholder="e.g., 550D"
          disabled={disabled}
          className={`${FIELD_CLASS_NAME} w-full`}
          {...register(`attributes.${attributeIndex}.values.${valueIndex}.value`)}
        />
        {valueError ? (
          <p className="mt-1 text-[11px] font-medium text-destructive sm:text-xs">{valueError}</p>
        ) : null}
      </div>
      <div className="col-start-1 row-start-2 flex min-w-0 flex-col sm:col-start-3 sm:row-start-1">
        <p className="mb-1 text-xs font-medium capitalize text-muted-foreground sm:hidden">
          Extra Price
        </p>
        <div className="flex h-7 items-center gap-1.5">
          <span className="text-xs text-muted-foreground">+ ₹</span>
          <Input
            size="xs"
            type="number"
            min={0}
            placeholder="e.g., 1500"
            disabled={disabled}
            className={`${FIELD_CLASS_NAME} w-16`}
            {...register(
              `attributes.${attributeIndex}.values.${valueIndex}.adjustmentAmount`,
              { valueAsNumber: true },
            )}
          />
          <span className="text-xs text-muted-foreground">/ bhari</span>
          <span className="inline-flex w-9 justify-start sm:w-10">
            {isNew ? (
              <span className="rounded-full bg-brand-primary px-1 py-px text-[9px] font-semibold leading-none text-white">
                NEW
              </span>
            ) : null}
          </span>
        </div>
        {amountError ? (
          <p className="mt-1 text-[11px] font-medium text-destructive sm:text-xs">
            {amountError}
          </p>
        ) : null}
      </div>
      <ActionButton
        icon={Trash2}
        shape="rounded"
        variant="ghost"
        size="sm"
        tooltip="Remove Value"
        aria-label="Remove Value"
        disabled={disabled}
        onClick={onRemove}
        className="col-start-2 row-start-1 mt-5 size-7 bg-transparent text-foreground hover:bg-transparent hover:text-destructive sm:col-start-4 sm:mt-0"
        iconClassName="size-3.5"
      />
    </div>
  );
}
