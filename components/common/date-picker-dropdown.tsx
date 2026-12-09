"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { ChevronDown } from "lucide-react";
import type { DropdownProps } from "react-day-picker";

import { cn } from "@/lib/utils";

interface IProps extends DropdownProps {
  className?: string;
}

export default function DatePickerDropdown({
  options,
  className,
  disabled,
  value,
  onChange,
  "aria-label": ariaLabel,
}: IProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const selectedValue = value == null ? "" : String(value);
  const selectedOption = options?.find(
    (option) => String(option.value) === selectedValue,
  );

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    listRef.current
      ?.querySelector<HTMLElement>("[data-selected='true']")
      ?.scrollIntoView({ block: "center" });
  }, [open]);

  const handleSelect = (nextValue: number) => {
    onChange?.({
      target: { value: String(nextValue) },
    } as ChangeEvent<HTMLSelectElement>);
    setOpen(false);
  };

  return (
    <span ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="inline-flex cursor-pointer items-center gap-1 rounded-md text-sm font-medium disabled:cursor-not-allowed"
        onClick={() => setOpen((current) => !current)}
      >
        {selectedOption?.label}
        <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden />
      </button>
      {open ? (
        <div
          ref={listRef}
          role="listbox"
          aria-label={ariaLabel}
          className="absolute top-full left-0 z-30 mt-1 max-h-60 min-w-full overflow-y-auto rounded-[10px] bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10"
        >
          {options?.map((option) => {
            const isSelected = String(option.value) === selectedValue;

            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                data-selected={isSelected}
                disabled={option.disabled}
                className={cn(
                  "flex w-full cursor-pointer items-center rounded-md px-2 py-1.5 text-left text-sm whitespace-nowrap hover:bg-accent",
                  isSelected && "bg-accent font-medium",
                  option.disabled && "cursor-not-allowed opacity-50",
                )}
                onClick={() => handleSelect(option.value)}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      ) : null}
    </span>
  );
}
