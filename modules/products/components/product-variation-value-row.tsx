"use client";

import { useRef } from "react";
import { GripVertical, Trash2 } from "lucide-react";
import {
  Controller,
  useWatch,
  type Control,
  type FieldErrors,
  type UseFormRegister,
  type UseFormSetValue,
} from "react-hook-form";

import ActionButton from "@/components/common/action-button";
import { Input } from "@/components/ui/input";
import { useMediaQuery } from "@/hooks/use-media-query";
import ProductVariationAdjustmentType from "@/modules/products/components/product-variation-adjustment-type";
import ProductVariationValueImage from "@/modules/products/components/product-variation-value-image";
import type { ProductVariationsFormValues } from "@/modules/products/helpers/validation-schemas";

const FIELD_CLASS_NAME = "h-7 min-h-7 px-2 text-xs";

interface IProps {
  attributeIndex: number;
  valueIndex: number;
  isNew: boolean;
  control: Control<ProductVariationsFormValues>;
  register: UseFormRegister<ProductVariationsFormValues>;
  setValue: UseFormSetValue<ProductVariationsFormValues>;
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
  control,
  register,
  setValue,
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
  const hintError =
    errors.attributes?.[attributeIndex]?.values?.[valueIndex]?.hintText
      ?.message;
  const amountError =
    errors.attributes?.[attributeIndex]?.values?.[valueIndex]?.adjustmentAmount
      ?.message;
  const typeError =
    errors.attributes?.[attributeIndex]?.values?.[valueIndex]?.adjustmentType
      ?.message;
  const imageError =
    errors.attributes?.[attributeIndex]?.values?.[valueIndex]?.imageFile
      ?.message;
  const rowRef = useRef<HTMLDivElement>(null);
  const canSort = useMediaQuery("(min-width: 640px)");
  const imageUrl = useWatch({
    control,
    name: `attributes.${attributeIndex}.values.${valueIndex}.imageUrl`,
  });
  const valueLabel = useWatch({
    control,
    name: `attributes.${attributeIndex}.values.${valueIndex}.value`,
  });

  return (
    <div
      ref={rowRef}
      className={`min-w-0 rounded-lg border border-border p-2 @min-[40rem]:rounded-md @min-[40rem]:border-transparent @min-[40rem]:p-0 ${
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
      <div className="flex min-w-0 items-start gap-2">
        <button
          type="button"
          draggable={canSort && !disabled}
          aria-label="Reorder Value"
          disabled={disabled}
          className="mt-5 hidden size-7 shrink-0 cursor-grab items-center justify-center rounded-md text-muted-foreground active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-60 @min-[40rem]:mt-5 @min-[40rem]:inline-flex"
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
        <div className="grid min-w-0 flex-1 gap-2 @min-[40rem]:grid-cols-[minmax(0,1fr)_minmax(12rem,auto)] @min-[40rem]:items-start">
          <div className="min-w-0">
            <p className="mb-1 text-xs font-medium capitalize text-muted-foreground">
              Value
            </p>
            <Input
              size="xs"
              maxLength={100}
              placeholder="e.g., 550D"
              disabled={disabled}
              className={`${FIELD_CLASS_NAME} w-full`}
              {...register(
                `attributes.${attributeIndex}.values.${valueIndex}.value`,
              )}
            />
            {valueError ? (
              <p className="mt-1 text-[11px] font-medium text-destructive sm:text-xs">
                {valueError}
              </p>
            ) : null}
            <p className="mt-2 mb-1 text-xs font-medium capitalize text-muted-foreground">
              Hint Text
            </p>
            <Input
              size="xs"
              maxLength={255}
              placeholder="e.g., High tensile strength"
              disabled={disabled}
              className={`${FIELD_CLASS_NAME} w-full`}
              {...register(
                `attributes.${attributeIndex}.values.${valueIndex}.hintText`,
              )}
            />
            {hintError ? (
              <p className="mt-1 text-[11px] font-medium text-destructive sm:text-xs">
                {hintError}
              </p>
            ) : null}
          </div>
          <div className="min-w-0">
            <p className="mb-1 text-xs font-medium capitalize text-muted-foreground">
              Rate Adjustment
            </p>
            <div className="flex min-w-0 flex-wrap items-center gap-1.5">
              <Controller
                name={`attributes.${attributeIndex}.values.${valueIndex}.adjustmentType`}
                control={control}
                render={({ field }) => (
                  <ProductVariationAdjustmentType
                    value={field.value === "lower" ? "lower" : "extra"}
                    onValueChange={field.onChange}
                    disabled={disabled}
                  />
                )}
              />
              <span className="text-xs text-muted-foreground">₹</span>
              <Input
                size="xs"
                type="number"
                min={0}
                placeholder="e.g., 1500"
                disabled={disabled}
                className={`${FIELD_CLASS_NAME} w-20 min-w-0`}
                {...register(
                  `attributes.${attributeIndex}.values.${valueIndex}.adjustmentAmount`,
                  { valueAsNumber: true },
                )}
              />
              <span className="text-xs text-muted-foreground">/ bhari</span>
              {isNew ? (
                <span className="rounded-full bg-brand-primary px-1 py-px text-[9px] font-semibold leading-none text-white">
                  NEW
                </span>
              ) : null}
            </div>
            {amountError || typeError ? (
              <p className="mt-1 text-[11px] font-medium text-destructive sm:text-xs">
                {amountError ?? typeError}
              </p>
            ) : null}
          </div>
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
          className="mt-5 size-7 shrink-0 bg-transparent text-foreground hover:bg-transparent hover:text-destructive"
          iconClassName="size-3.5"
        />
      </div>
      <div className="mt-2 min-w-0 @min-[40rem]:ml-9">
        <p className="mb-1 text-xs font-medium capitalize text-muted-foreground">
          Image
        </p>
        <Controller
          name={`attributes.${attributeIndex}.values.${valueIndex}.imageFile`}
          control={control}
          render={({ field }) => (
            <ProductVariationValueImage
              file={field.value instanceof File ? field.value : null}
              imageUrl={imageUrl ?? ""}
              value={valueLabel ?? ""}
              disabled={disabled}
              error={imageError}
              onFileChange={(next) => {
                field.onChange(next);
                setValue(
                  `attributes.${attributeIndex}.values.${valueIndex}.removeImage`,
                  false,
                );
              }}
              onRemoveExisting={() => {
                field.onChange(null);
                setValue(
                  `attributes.${attributeIndex}.values.${valueIndex}.imageUrl`,
                  "",
                );
                setValue(
                  `attributes.${attributeIndex}.values.${valueIndex}.removeImage`,
                  true,
                );
              }}
            />
          )}
        />
      </div>
    </div>
  );
}
