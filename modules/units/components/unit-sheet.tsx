"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, type Resolver } from "react-hook-form";

import FormSheet from "@/components/common/form-sheet";
import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import {
  unitSchema,
  type UnitFormValues,
} from "@/modules/units/helpers/validation-schemas";
import { useSaveUnit } from "@/modules/units/hooks/use-save-unit";
import type { Unit } from "@/types/units";

interface IProps {
  setOpen: (open: boolean) => void;
  unit?: Unit | null;
}

export default function UnitSheet({ setOpen, unit }: IProps) {
  const isEditing = Boolean(unit?.id);
  const title = isEditing ? "Edit Unit" : "Add Unit";
  const { isLoading, saveUnit } = useSaveUnit(() => setOpen(false));
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UnitFormValues>({
    resolver: yupResolver(unitSchema) as unknown as Resolver<UnitFormValues>,
    defaultValues: {
      name: unit?.name ?? "",
      shortCode: unit?.shortCode ?? "",
    },
  });

  const onSubmit = (values: UnitFormValues) => {
    return saveUnit({
      unitId: unit?.id,
      values,
    });
  };

  return (
    <FormSheet
      open
      setOpen={setOpen}
      title={title}
      submitLabel="Save Unit"
      isLoading={isLoading}
      className="data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:sm:max-w-[420px]"
      onSubmit={handleSubmit(onSubmit)}
      header={
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-foreground">
            {title}
          </p>
          {unit ? (
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {unit.name}
            </p>
          ) : null}
        </div>
      }
    >
      <div className="flex flex-col gap-5">
        <InputWrapper label="Unit name *" error={errors.name?.message}>
          <Input
            size="sm"
            maxLength={100}
            placeholder="e.g., Coil"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("name")}
          />
        </InputWrapper>

        <InputWrapper
          label="Short code *"
          error={errors.shortCode?.message}
          helperText="1–6 lowercase letters. Must be unique. Used on orders, invoices and conversions."
        >
          <Input
            size="sm"
            maxLength={6}
            placeholder="e.g., coil"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("shortCode")}
          />
        </InputWrapper>
      </div>
    </FormSheet>
  );
}
