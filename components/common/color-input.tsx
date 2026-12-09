"use client";

import { useRef } from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface IProps {
  id?: string;
  name?: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  size?: "default" | "sm";
}

function expandHex(value: string) {
  const trimmed = value.trim();
  const withHash = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;

  if (/^#[0-9a-fA-F]{3}$/.test(withHash)) {
    const [red, green, blue] = withHash.slice(1);
    return `#${red}${red}${green}${green}${blue}${blue}`.toLowerCase();
  }

  if (/^#[0-9a-fA-F]{6}$/.test(withHash)) {
    return withHash.toLowerCase();
  }

  return null;
}

export default function ColorInput({
  id,
  name,
  label = "Color",
  value,
  onChange,
  required = false,
  disabled = false,
  className,
  size = "default",
}: IProps) {
  const isSmall = size === "sm";
  const parsed = expandHex(value);
  const lastValid = useRef(parsed ?? "#000000");

  if (parsed) {
    lastValid.current = parsed;
  }

  const swatch = parsed ?? lastValid.current;

  return (
    <div
      className={cn(
        "flex min-w-0 items-center border border-border bg-background shadow-sm transition-colors",
        "focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/20",
        isSmall ? "h-8 gap-1.5 rounded-[10px] pr-2 pl-1" : "gap-2 rounded-xl p-1.5 pr-2",
        disabled && "cursor-not-allowed opacity-60",
        className,
      )}
    >
      <label
        className={cn(
          "relative shrink-0 overflow-hidden ring-1 ring-black/10 ring-inset",
          isSmall ? "size-6 rounded-md" : "size-11 rounded-lg",
          disabled ? "cursor-not-allowed" : "cursor-pointer",
        )}
      >
        <span
          aria-hidden
          className="absolute inset-0"
          style={{ backgroundColor: swatch }}
        />
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-white/45 to-transparent"
        />
        <input
          type="color"
          aria-label={`${label} picker`}
          value={swatch}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value.toLowerCase())}
          className="absolute inset-0 cursor-pointer opacity-0 disabled:cursor-not-allowed"
        />
      </label>
      <div className={cn("flex min-w-0 flex-1 flex-col", isSmall ? "gap-0.5" : "gap-1 py-0.5 pr-1")}>
        <Input
          id={id}
          name={name}
          value={value}
          size={size}
          required={required}
          disabled={disabled}
          autoComplete="off"
          spellCheck={false}
          aria-label={label}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            "border-0 bg-transparent font-mono uppercase shadow-none focus:ring-0",
            isSmall
              ? "h-4 min-h-4 px-1 py-0 text-xs leading-4 tracking-normal sm:h-4 sm:min-h-4 sm:px-1 sm:py-0 sm:text-xs lg:px-1"
              : "h-6 min-h-6 px-1 py-0 text-sm tracking-wide sm:min-h-6 sm:px-1",
          )}
        />
        <span
          aria-hidden
          className={cn("rounded-full", isSmall ? "mx-1 h-0.5" : "mx-1 h-1.5")}
          style={{
            backgroundImage: `linear-gradient(90deg, ${swatch}, color-mix(in srgb, ${swatch} 55%, white))`,
          }}
        />
      </div>
    </div>
  );
}
