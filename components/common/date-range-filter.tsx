"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { CalendarDays, ChevronDown } from "lucide-react";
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
import { cn } from "@/lib/utils";

import {
  DATE_RANGE_CALENDAR_CLASS_NAME,
  DATE_RANGE_CALENDAR_CLASS_NAMES,
} from "./helpers/date-range-calendar";

interface DateRangeValue {
  from?: string;
  to?: string;
}

interface IProps {
  value?: DateRangeValue | null;
  onValueChange?: (value: { from: string; to: string } | null) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  isClearable?: boolean;
  isSelectedHighlighted?: boolean;
  variant?: "input" | "icon";
  tooltip?: string;
}

function toIsoDate(date: Date) {
  return format(date, "yyyy-MM-dd");
}

function formatDisplayDate(isoDate: string) {
  return format(parseISO(isoDate), "d/MM/yyyy");
}

function toDateRange(value?: DateRangeValue | null): DateRange | undefined {
  if (!value?.from) return undefined;

  return {
    from: parseISO(value.from),
    to: value.to ? parseISO(value.to) : undefined,
  };
}

export default function DateRangeFilter({
  value = null,
  onValueChange,
  placeholder = "Purchase Date",
  disabled = false,
  className,
  isClearable = true,
  isSelectedHighlighted = false,
  variant = "input",
  tooltip,
}: IProps) {
  const [open, setOpen] = useState(false);
  const [draftRange, setDraftRange] = useState<DateRange | undefined>();
  const [pendingStart, setPendingStart] = useState<Date | undefined>();
  const isIconVariant = variant === "icon";
  const hasRange = Boolean(value?.from && value?.to);
  const isHighlighted = Boolean(isSelectedHighlighted && hasRange);
  const showClear = Boolean(
    isClearable && hasRange && !open && !disabled && !isIconVariant,
  );
  const showPopoverClear = Boolean(isClearable && hasRange && isIconVariant);
  const displayLabel = hasRange
    ? `${formatDisplayDate(value!.from!)} - ${formatDisplayDate(value!.to!)}`
    : null;

  const handleOpenChange = (nextOpen: boolean) => {
    if (disabled) return;

    setOpen(nextOpen);
    setPendingStart(undefined);
    setDraftRange(nextOpen ? toDateRange(value) : undefined);
  };

  const applyRange = (from: Date, to: Date) => {
    const start = from <= to ? from : to;
    const end = from <= to ? to : from;

    onValueChange?.({ from: toIsoDate(start), to: toIsoDate(end) });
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
      toIsoDate(pendingStart) === toIsoDate(triggerDate)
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
          align={isIconVariant ? "end" : "start"}
          sideOffset={6}
          className="w-auto rounded-[10px] bg-background p-2"
        >
          <Calendar
            mode="range"
            numberOfMonths={2}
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
