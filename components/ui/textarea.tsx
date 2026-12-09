import * as React from "react";

import { cn } from "@/lib/utils";

interface IProps extends React.ComponentProps<"textarea"> {
  size?: "default" | "sm" | "xs";
}

const SIZE_STYLES = {
  default: "min-h-20 px-3 py-2 text-sm",
  sm: "min-h-16 px-2.5 py-1.5 text-sm sm:px-3",
  xs: "min-h-14 px-2 py-1 text-xs",
} as const;

const Textarea = React.forwardRef<HTMLTextAreaElement, IProps>(
  ({ className, size = "default", ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      data-slot="textarea"
      className={cn(
        "flex w-full rounded-[10px] border border-border bg-background text-foreground shadow-sm outline-none transition-all placeholder:text-muted-foreground",
        SIZE_STYLES[size],
        "focus:border-brand-primary focus:outline-none focus:ring-0",
        "disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground disabled:placeholder:text-muted-foreground disabled:opacity-100",
        className,
      )}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";

export { Textarea };
