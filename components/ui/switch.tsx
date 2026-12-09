"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";

import { cn } from "@/lib/utils";

interface IProps extends SwitchPrimitive.Root.Props {
  isLoading?: boolean;
}

function Switch({
  className,
  isLoading = false,
  disabled,
  ...props
}: IProps) {
  const isDisabled = Boolean(disabled || isLoading);

  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent bg-muted p-0.5 transition-colors",
        "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-primary/50",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        "data-checked:border-brand-primary data-checked:bg-brand-primary",
        className,
      )}
      {...props}
      disabled={isDisabled}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-4 rounded-full bg-background shadow-sm ring-0 transition-transform",
          "translate-x-0 data-checked:translate-x-4",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export default Switch;
export { Switch };
