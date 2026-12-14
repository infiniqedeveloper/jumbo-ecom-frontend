"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useWatch, type Control, type UseFormRegister } from "react-hook-form";

import InfoNote from "@/components/common/info-note";
import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import { queryKeys } from "@/lib/query-keys";
import { cn } from "@/lib/utils";
import {
  collectCachedUnits,
  getUnitBreakdownName,
} from "@/modules/products/helpers/unit-breakdown";
import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";
import { useInfiniteUnits } from "@/modules/units/hooks/use-infinite-units";
import { useAuth } from "@/providers/auth-provider";

const FIELD_CLASS_NAME =
  "h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm";

interface IProps {
  register: UseFormRegister<ProductDetailsFormValues>;
  control: Control<ProductDetailsFormValues>;
  error?: string;
  visible: boolean;
  disabled?: boolean;
}

export default function ProductConversionRateField({
  register,
  control,
  error,
  visible,
  disabled = false,
}: IProps) {
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();
  const { units } = useInfiniteUnits("", isAuthenticated);
  const [customerBuyUnitId, adSellUnitId] = useWatch({
    control,
    name: ["customerBuyUnitId", "adSellUnitId"],
  });
  const knownUnits = [
    ...units,
    ...collectCachedUnits(
      queryClient.getQueriesData({ queryKey: queryKeys.units.all[0] }),
    ),
  ];
  const buyUnitName = getUnitBreakdownName(
    knownUnits,
    customerBuyUnitId ?? "",
    "Buy unit",
  );
  const sellUnitName = getUnitBreakdownName(
    knownUnits,
    adSellUnitId ?? "",
    "Sell unit",
  );

  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows,opacity,transform] duration-300 ease-out",
        visible
          ? "grid-rows-[1fr] translate-y-0 opacity-100"
          : "pointer-events-none grid-rows-[0fr] -translate-y-1 opacity-0",
      )}
      aria-hidden={!visible}
    >
      <div className="overflow-hidden">
        <div className={cn("transition-[padding] duration-300", visible ? "pt-4" : "pt-0")}>
          <InputWrapper
            label="Conversion Rate *"
            error={visible ? error : undefined}
            prefix={
              <span
                className="max-w-24 truncate text-xs"
                title={`1 ${sellUnitName} =`}
              >
                1 {sellUnitName} =
              </span>
            }
            suffix={
              <span className="max-w-16 truncate text-xs" title={buyUnitName}>
                {buyUnitName}
              </span>
            }
          >
            <Input
              size="sm"
              type="number"
              min={0}
              placeholder="e.g., 1000"
              disabled={disabled || !visible}
              tabIndex={visible ? undefined : -1}
              className={FIELD_CLASS_NAME}
              {...register("conversionRate", {
                setValueAs: (value) =>
                  value === "" || value === null ? null : Number(value),
              })}
            />
          </InputWrapper>
          {visible ? (
            <div className="pt-3">
              <InfoNote title="Conversion Rate">
                Enter how many {buyUnitName} equal 1 {sellUnitName}. For
                example, 1000 means 1000 {buyUnitName} equal 1 {sellUnitName}.
              </InfoNote>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
