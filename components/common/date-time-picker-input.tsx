"use client";

import { useMemo, useState } from "react";
import { format, isValid, parseISO } from "date-fns";
import { getDefaultClassNames } from "react-day-picker";
import { Calendar as CalendarIcon } from "lucide-react";

import CustomSelect from "@/components/common/custom-select";
import DatePickerDropdown from "@/components/common/date-picker-dropdown";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const DATE_TIME_VALUE = "yyyy-MM-dd'T'HH:mm";
const DATE_TIME_LABEL = "dd/MM/yyyy hh:mm a";

const currentYear = new Date().getFullYear();
const startMonth = new Date(currentYear - 100, 0);
const endMonth = new Date(currentYear + 100, 11);
const hours = Array.from({ length: 12 }, (_, index) => String(index + 1));
const minutes = Array.from({ length: 60 }, (_, index) =>
  String(index).padStart(2, "0"),
);
const hourOptions = hours.map((hour) => ({
  label: hour.padStart(2, "0"),
  value: hour,
}));
const minuteOptions = minutes.map((minute) => ({
  label: minute,
  value: minute,
}));
const periodOptions = [
  { label: "AM", value: "AM" },
  { label: "PM", value: "PM" },
];
const timeSelectClassName =
  "h-8 w-full [&_[data-slot=select-trigger]]:h-8! [&_[data-slot=select-trigger]]:min-h-8! [&_[data-slot=select-trigger]]:px-1.5";
const timeMenuClassName = "max-h-48! overflow-y-auto";
const calendarClassNames = getDefaultClassNames();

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
}

function parseDateTime(value: string) {
  if (!value) return undefined;

  const parsed = parseISO(value);
  return isValid(parsed) ? parsed : undefined;
}

function toHourCycle(date: Date) {
  const hour24 = date.getHours();

  return {
    hour: String(hour24 % 12 || 12),
    minute: String(date.getMinutes()).padStart(2, "0"),
    period: hour24 >= 12 ? "PM" : "AM",
  };
}

function toDateTimeValue(
  date: Date,
  hour: string,
  minute: string,
  period: string,
) {
  const hourNumber = Number(hour);
  const minuteNumber = Number(minute);
  const hours24 = (hourNumber % 12) + (period === "PM" ? 12 : 0);
  const nextDate = new Date(date);
  nextDate.setHours(hours24, minuteNumber, 0, 0);

  return format(nextDate, DATE_TIME_VALUE);
}

export default function DateTimePickerInput({
  value = "",
  onValueChange,
  placeholder = "e.g., 06/09/2026 05:07 PM",
  disabled = false,
  className,
  triggerClassName,
  size = "sm",
  id,
  name,
}: IProps) {
  const [open, setOpen] = useState(false);
  const selectedDate = useMemo(() => parseDateTime(value), [value]);
  const time = selectedDate ? toHourCycle(selectedDate) : toHourCycle(new Date());
  const label = selectedDate
    ? format(selectedDate, DATE_TIME_LABEL)
    : placeholder;

  const updateValue = (
    date: Date,
    hour = time.hour,
    minute = time.minute,
    period = time.period,
  ) => {
    onValueChange?.(toDateTimeValue(date, hour, minute, period));
  };

  return (
    <div className={cn("relative min-w-0", className)}>
      <Popover
        open={open}
        onOpenChange={(nextOpen, eventDetails) => {
          const target = eventDetails.event.target;
          const pressedSelect =
            !nextOpen &&
            target instanceof Element &&
            Boolean(target.closest("[data-slot^=select]"));

          if (pressedSelect) return;
          setOpen(nextOpen);
        }}
      >
        <PopoverTrigger
          render={
            <Button
              type="button"
              variant="outline"
              id={id}
              disabled={disabled}
              className={cn(
                "w-full cursor-pointer justify-start rounded-[10px] border-border bg-background px-2.5 font-normal shadow-sm",
                "hover:bg-background",
                "focus-visible:border-brand-primary focus-visible:ring-0",
                "data-popup-open:border-brand-primary",
                "disabled:cursor-not-allowed",
                size === "sm" ? "h-8 min-h-8 text-sm" : "h-11 min-h-[44px] text-sm",
                triggerClassName,
                selectedDate
                  ? "text-foreground hover:text-foreground"
                  : "text-muted-foreground hover:text-muted-foreground",
                "pr-9",
              )}
            >
              {label}
            </Button>
          }
        />
        <PopoverContent
          className="w-56! gap-0 overflow-visible border border-border bg-popover p-0 text-popover-foreground"
          align="start"
        >
          <div className="w-full">
          <Calendar
            mode="single"
            selected={selectedDate}
            defaultMonth={selectedDate}
            captionLayout="dropdown"
            startMonth={startMonth}
            endMonth={endMonth}
            components={{ Dropdown: DatePickerDropdown }}
            className="w-full bg-popover p-2 [&_button[data-selected-single=true]]:bg-brand-primary [&_button[data-selected-single=true]]:text-white"
            classNames={{
              root: cn(calendarClassNames.root, "w-full"),
              months: cn(calendarClassNames.months, "flex w-full flex-col"),
              month: cn(calendarClassNames.month, "flex w-full flex-col gap-3"),
              month_grid: cn(
                calendarClassNames.month_grid,
                "w-full table-fixed",
              ),
              weekdays: cn(calendarClassNames.weekdays, "flex w-full"),
              weekday: cn(calendarClassNames.weekday, "flex-1 text-center"),
              week: cn(calendarClassNames.week, "mt-1 flex w-full"),
              day: cn(calendarClassNames.day, "flex-1"),
            }}
            onSelect={(date) => {
              if (!date) return;
              updateValue(date);
            }}
          />
          <div
            className="grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 border-t border-border px-2 py-2"
            onPointerDown={(event) => event.stopPropagation()}
          >
            <CustomSelect
              options={hourOptions}
              value={time.hour}
              onValueChange={(hour) => {
                if (!hour) return;
                updateValue(
                  selectedDate ?? new Date(),
                  hour,
                  time.minute,
                  time.period,
                );
              }}
              placeholder="e.g., 05"
              isSearchable={false}
              overlayLayer="dialog"
              size="sm"
              className={timeSelectClassName}
              contentClassName={timeMenuClassName}
            />
            <span className="text-muted-foreground">:</span>
            <CustomSelect
              options={minuteOptions}
              value={time.minute}
              onValueChange={(minute) => {
                if (!minute) return;
                updateValue(
                  selectedDate ?? new Date(),
                  time.hour,
                  minute,
                  time.period,
                );
              }}
              placeholder="e.g., 07"
              isSearchable={false}
              overlayLayer="dialog"
              size="sm"
              className={timeSelectClassName}
              contentClassName={timeMenuClassName}
            />
            <CustomSelect
              options={periodOptions}
              value={time.period}
              onValueChange={(period) => {
                if (!period) return;
                updateValue(
                  selectedDate ?? new Date(),
                  time.hour,
                  time.minute,
                  period,
                );
              }}
              placeholder="e.g., PM"
              isSearchable={false}
              overlayLayer="dialog"
              size="sm"
              className={timeSelectClassName}
              contentClassName={timeMenuClassName}
            />
          </div>
          </div>
        </PopoverContent>
        {name ? <input type="hidden" name={name} value={value} /> : null}
      </Popover>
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
