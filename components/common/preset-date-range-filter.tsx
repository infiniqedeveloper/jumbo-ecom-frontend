"use client";

import { useMemo, useState } from "react";
import { CalendarDays, CheckIcon, ChevronDown } from "lucide-react";
import type { DateRange } from "react-day-picker";

import ActionButton from "@/components/common/action-button";
import CloseIcon from "@/components/common/close-icon";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

import {
  DATE_RANGE_CALENDAR_CLASS_NAME,
  DATE_RANGE_CALENDAR_CLASS_NAMES,
} from "./helpers/date-range-calendar";
import {
  getPresetDisplayLabel,
  isCompletePresetRange,
  toPresetDateRange,
  toPresetIsoDate,
  type PresetDateRangeFilterOption,
  type PresetDateRangeFilterValue,
} from "./helpers/preset-date-range";

interface IProps<TPreset extends string = string> {
  options?: PresetDateRangeFilterOption<TPreset>[];
  value?: PresetDateRangeFilterValue<TPreset> | null;
  onValueChange?: (value: PresetDateRangeFilterValue<TPreset> | null) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  isClearable?: boolean;
  isSelectedHighlighted?: boolean;
  isRangeOnly?: boolean;
  variant?: "input" | "icon";
  tooltip?: string;
  align?: "start" | "end";
}

export default function PresetDateRangeFilter<
  TPreset extends string = string,
>({
  options = [],
  value = null,
  onValueChange,
  placeholder = "Select date",
  disabled = false,
  className,
  isClearable = true,
  isSelectedHighlighted = false,
  isRangeOnly = false,
  variant = "input",
  tooltip,
  align,
}: IProps<TPreset>) {
  const isSmallScreen = useMediaQuery("(max-width: 639px)");
  const [open, setOpen] = useState(false);
  const [isCustomOpen, setIsCustomOpen] = useState(false);
  const [draftRange, setDraftRange] = useState<DateRange | undefined>();
  const [pendingStart, setPendingStart] = useState<Date | undefined>();
  const customPreset = useMemo(
    () =>
      (options.find((option) => option.isCustom)?.value ??
        "custom") as TPreset,
    [options],
  );
  const isIconVariant = variant === "icon";
  const showCalendarPanel = isRangeOnly || isCustomOpen;
  const hasCompleteCustom = isCompletePresetRange(value, customPreset);
  const hasSelection = isRangeOnly
    ? hasCompleteCustom
    : Boolean(value) && (value?.preset !== customPreset || hasCompleteCustom);
  const isHighlighted = Boolean(isSelectedHighlighted && hasSelection);
  const showClear = Boolean(
    isClearable && hasSelection && !open && !disabled && !isIconVariant,
  );
  const showPopoverClear = Boolean(
    isClearable && hasSelection && isIconVariant,
  );
  const displayLabel = getPresetDisplayLabel(
    options,
    value,
    customPreset,
    isRangeOnly,
  );

  const openCustomPanel = () => {
    setDraftRange(
      hasCompleteCustom ? toPresetDateRange(value, customPreset) : undefined,
    );
    setPendingStart(undefined);
    setIsCustomOpen(true);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (disabled) return;

    setOpen(nextOpen);
    setPendingStart(undefined);

    if (!nextOpen) {
      setDraftRange(undefined);
      setIsCustomOpen(false);
      return;
    }

    if (isRangeOnly || hasCompleteCustom) {
      openCustomPanel();
      return;
    }

    setIsCustomOpen(false);
  };

  const handlePresetSelect = (option: PresetDateRangeFilterOption<TPreset>) => {
    if (option.isCustom) {
      openCustomPanel();
      return;
    }

    onValueChange?.({ preset: option.value });
    setIsCustomOpen(false);
    setOpen(false);
  };

  const applyRange = (from: Date, to: Date) => {
    const start = from <= to ? from : to;
    const end = from <= to ? to : from;

    onValueChange?.({
      preset: customPreset,
      from: toPresetIsoDate(start),
      to: toPresetIsoDate(end),
    });
    setDraftRange({ from: start, to: end });
    setPendingStart(undefined);
    setOpen(false);
  };

  const handleRangeSelect = (
    _range: DateRange | undefined,
    triggerDate: Date,
  ) => {
    if (
      pendingStart &&
      toPresetIsoDate(pendingStart) === toPresetIsoDate(triggerDate)
    ) {
      applyRange(triggerDate, triggerDate);
      return;
    }

    if (!pendingStart) {
      setPendingStart(triggerDate);
      setDraftRange({ from: triggerDate, to: undefined });
      return;
    }

    applyRange(pendingStart, triggerDate);
  };

  const handleClear = () => {
    onValueChange?.(null);
    setDraftRange(undefined);
    setPendingStart(undefined);
    setIsCustomOpen(false);
    setOpen(false);
  };

  return (
    <div className={cn("relative min-w-0 max-w-full", className)}>
      <Popover open={open} onOpenChange={handleOpenChange}>
        {isIconVariant ? (
          <PopoverTrigger
            disabled={disabled}
            render={
              <ActionButton
                icon={CalendarDays}
                size="sm"
                variant="outline"
                shape="rounded"
                aria-label={tooltip ?? placeholder}
                tooltip={displayLabel ?? tooltip ?? placeholder}
                isSelectedHighlighted={isHighlighted}
                count={isHighlighted ? 1 : undefined}
                className="shrink-0"
              />
            }
          />
        ) : (
          <PopoverTrigger
            disabled={disabled}
            className={cn(
              "flex h-8 w-full min-w-0 cursor-pointer items-center gap-2 rounded-[10px] border border-border bg-background px-2.5 text-sm shadow-sm outline-none",
              "focus-visible:border-brand-primary",
              "data-popup-open:border-brand-primary",
              "disabled:cursor-not-allowed disabled:opacity-60",
              showClear && "pr-8",
              isHighlighted && "border-brand-primary bg-brand-primary/10",
            )}
          >
            <CalendarDays
              className={cn(
                "size-4 shrink-0",
                isHighlighted ? "text-brand-primary" : "text-muted-foreground",
              )}
              aria-hidden
            />
            <span
              className={cn(
                "min-w-0 flex-1 truncate text-left",
                displayLabel
                  ? "font-medium text-foreground"
                  : "text-muted-foreground",
              )}
            >
              {displayLabel ?? placeholder}
            </span>
            {showClear ? null : (
              <ChevronDown
                className={cn(
                  "size-4 shrink-0 text-muted-foreground transition-transform",
                  open && "rotate-180",
                  isHighlighted && "text-brand-primary",
                )}
                aria-hidden
              />
            )}
          </PopoverTrigger>
        )}
        <PopoverContent
          align={align ?? (isIconVariant ? "end" : "start")}
          sideOffset={6}
          className={cn(
            "max-w-[calc(100vw-1.5rem)] flex-col gap-0 rounded-[10px] bg-background p-0 sm:flex-row",
            showCalendarPanel ? "w-auto" : "w-(--anchor-width) min-w-36",
          )}
        >
          {isRangeOnly ? null : (
            <div
              role="listbox"
              className={cn(
                "flex shrink-0 flex-col p-1",
                showCalendarPanel
                  ? "border-b border-border sm:w-40 sm:border-r sm:border-b-0"
                  : "w-full",
              )}
            >
              {options.map((option) => {
                const isSelected = showCalendarPanel
                  ? Boolean(option.isCustom)
                  : hasSelection && value?.preset === option.value;
                const isDisabled = option.disabled || disabled;

                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={isDisabled}
                    className={cn(
                      "relative flex w-full items-center gap-1.5 rounded-md py-2 pr-8 pl-1.5 text-left text-sm whitespace-nowrap outline-hidden select-none",
                      "hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground",
                      isDisabled
                        ? "cursor-not-allowed opacity-50"
                        : "cursor-pointer",
                    )}
                    onClick={() => handlePresetSelect(option)}
                  >
                    <span className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
                      {option.label}
                    </span>
                    {isSelected ? (
                      <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
                        <CheckIcon className="pointer-events-none size-4" />
                      </span>
                    ) : null}
                  </button>
                );
              })}
              {showPopoverClear && !showCalendarPanel ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="mt-1 h-7 justify-start px-2 text-xs"
                  onClick={handleClear}
                >
                  Clear
                </Button>
              ) : null}
            </div>
          )}
          {showCalendarPanel ? (
            <div className="flex min-w-0 flex-col gap-2 p-2">
              <Calendar
                mode="range"
                numberOfMonths={isSmallScreen ? 1 : 2}
                selected={draftRange}
                onSelect={handleRangeSelect}
                defaultMonth={draftRange?.from ?? new Date()}
                className={DATE_RANGE_CALENDAR_CLASS_NAME}
                classNames={DATE_RANGE_CALENDAR_CLASS_NAMES}
              />
              {showPopoverClear ? (
                <div className="flex items-center justify-between gap-2 border-t border-border px-1 pt-2">
                  <span className="truncate text-xs font-medium text-foreground">
                    {displayLabel}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-7 shrink-0 px-2 text-xs"
                    onClick={handleClear}
                  >
                    Clear
                  </Button>
                </div>
              ) : null}
            </div>
          ) : null}
        </PopoverContent>
      </Popover>
      {showClear ? (
        <CloseIcon
          onClick={handleClear}
          aria-label="Clear date filter"
          className="top-1/2 right-1 z-10 size-6 -translate-y-1/2"
        />
      ) : null}
    </div>
  );
}
