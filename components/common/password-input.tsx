"use client";

import { forwardRef, useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface IProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  size?: "default" | "sm";
}

const PasswordInput = forwardRef<HTMLInputElement, IProps>(
  ({ className, disabled, size = "default", ...props }, ref) => {
    const [isVisible, setIsVisible] = useState(false);
    const isSmall = size === "sm";

    return (
      <div className="relative w-full">
        <Input
          ref={ref}
          type={isVisible ? "text" : "password"}
          size={size}
          disabled={disabled}
          className={cn(isSmall ? "pr-9" : "pr-12", className)}
          {...props}
        />
        <button
          type="button"
          disabled={disabled}
          className={cn(
            "absolute top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60",
            isSmall ? "right-1 size-6" : "right-3 size-8",
          )}
          onClick={() => setIsVisible((current) => !current)}
          aria-label={isVisible ? "Hide password" : "Show password"}
          aria-pressed={isVisible}
        >
          {isVisible ? (
            <EyeOff className={isSmall ? "size-3.5" : "size-4"} aria-hidden />
          ) : (
            <Eye className={isSmall ? "size-3.5" : "size-4"} aria-hidden />
          )}
        </button>
      </div>
    );
  },
);

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;
