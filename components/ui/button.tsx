import * as React from "react";

import { Button as ButtonPrimitive } from "@base-ui/react/button";

import { cva, type VariantProps } from "class-variance-authority";

import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed data-disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        default:
          "h-[50px] w-full rounded-sm bg-brand-primary text-lg font-medium text-white shadow-sm hover:bg-brand-primary/90 disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none",

        destructive:
          "bg-destructive text-white hover:bg-destructive/90",

        warning:
          "border border-warning bg-warning/25 text-warning-foreground hover:bg-warning/35",

        outline:
          "h-[50px] w-full rounded-[18px] border border-brand-primary bg-transparent text-lg font-medium text-brand-primary hover:bg-brand-primary/10 disabled:border-muted disabled:text-muted-foreground",

        secondary:
          "bg-brand-secondary text-white hover:bg-brand-secondary/90",

        ghost:
          "hover:bg-brand-primary/10 hover:text-brand-primary",

        link:
          "text-brand-primary underline-offset-4 hover:underline",
      },

      size: {
        default: "h-10 px-4 py-2",

        xs: "h-7 rounded-md px-2 text-xs",

        sm: "h-9 rounded px-3",

        lg: "h-11 rounded px-8",

        icon: "h-10 w-10",

        "icon-sm": "h-8 w-8",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

interface IProps
  extends ButtonPrimitive.Props,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, IProps>(
  (
    {
      className,
      variant,
      size,
      isLoading = false,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    return (
      <ButtonPrimitive
        data-slot="button"
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={isLoading || disabled}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : null}

        {children}
      </ButtonPrimitive>
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };