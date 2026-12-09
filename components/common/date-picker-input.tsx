"use client";

import { useMemo, useState } from "react";
import { format, isValid, parseISO } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import CloseIcon from "@/components/common/close-icon";
import DatePickerDropdown from "@/components/common/date-picker-dropdown";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

function toIsoDate(date: Date) {
  return format(date, "yyyy-MM-dd");
}

function formatDisplayDate(isoDate: string, pattern: string) {
  return format(parseISO(isoDate), pattern);
}

const currentYear = new Date().getFullYear();
const startMonth = new Date(currentYear - 100, 0);
const endMonth = new Date(currentYear + 100, 11);

interface IProps {
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  triggerClassName?: string;
  size?: "default" | "sm";
  id?: string;
  name?: string;
  isClearable?: boolean;
  disabledDates?: (date: Date) => boolean;
  displayFormat?: string;
}

export default function DatePickerInput({
  value = "",
  onValueChange,
  placeholder = "e.g., June 01, 2025",
  disabled = false,
  className,
  triggerClassName,
  size = "sm",
  id,
  name,
  isClearable = true,
  disabledDates,
  displayFormat = "MMMM dd, yyyy",
}: IProps) {
  const [open, setOpen] = useState(false);
  const selectedDate = useMemo(() => {
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return undefined;
    }

    const parsed = parseISO(value);
    return isValid(parsed) ? parsed : undefined;
  }, [value]);
  const label = selectedDate ? formatDisplayDate(value, displayFormat) : placeholder;
  const showClear = Boolean(isClearable && selectedDate && !disabled);

  const handleClear = () => {
    onValueChange?.("");
    setOpen(false);
  };

  return (
    <div className={cn("relative min-w-0", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              type="button"
              variant="outline"
              id={id}
              disabled={disabled}
              className={cn(
                "w-full cursor-pointer justify-start rounded-[10px] border-border bg-background px-2.5 font-normal text-foreground shadow-sm",
                "hover:bg-background",
                "focus-visible:border-brand-primary focus-visible:ring-0",
                "data-popup-open:border-brand-primary",
                "disabled:cursor-not-allowed",
                size === "sm" ? "h-8 min-h-8 text-sm" : "h-11 min-h-[44px] text-sm",
                triggerClassName,
                selectedDate
                  ? "hover:text-foreground"
                  : "text-muted-foreground hover:text-muted-foreground",
                showClear ? "pr-14" : "pr-9",
              )}
            >
              {label}
            </Button>
          }
        />
        <PopoverContent
          className="w-auto overflow-visible border border-border bg-popover p-0 text-popover-foreground"
          align="start"
        >
          <Calendar
            mode="single"
            selected={selectedDate}
            defaultMonth={selectedDate}
            captionLayout="dropdown"
            startMonth={startMonth}
            endMonth={endMonth}
            disabled={disabledDates}
            components={{ Dropdown: DatePickerDropdown }}
            className="bg-popover p-2 [&_button[data-selected-single=true]]:bg-brand-primary [&_button[data-selected-single=true]]:text-white"
            onSelect={(date) => {
              onValueChange?.(date ? toIsoDate(date) : "");
              setOpen(false);
            }}
          />
        </PopoverContent>
        {name ? <input type="hidden" name={name} value={value} /> : null}
      </Popover>
      {showClear ? (
        <CloseIcon
          onClick={handleClear}
          className={cn(
            "top-1/2 z-10 -translate-y-1/2",
            size === "sm" ? "right-7 size-6" : "right-9 size-7",
          )}
          aria-label="Clear date"
        />
      ) : null}
      <CalendarIcon
        className={cn(
          "pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground",
          size === "sm" ? "right-2.5 size-3.5" : "right-3.5 size-4",
        )}
        aria-hidden
      />
    </div>
  );
}
