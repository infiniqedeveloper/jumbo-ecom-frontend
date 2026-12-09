import * as React from "react";
import NextLink from "next/link";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const linkVariants = cva("inline-flex cursor-pointer transition-colors", {
  variants: {
    variant: {
      default: "font-medium text-brand-secondary hover:text-brand-primary",
      subtle:
        "shrink-0 text-[11px] font-medium text-brand-secondary transition-opacity hover:text-brand-primary sm:text-[12px]",
      underline:
        "border-b border-transparent font-semibold text-brand-secondary transition-all hover:border-brand-secondary hover:text-brand-primary",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

interface IProps
  extends React.ComponentProps<typeof NextLink>,
    VariantProps<typeof linkVariants> {}

function Link({ className, variant, ...props }: IProps) {
  return (
    <NextLink className={cn(linkVariants({ variant, className }))} {...props} />
  );
}

function LinkButton({
  className,
  variant,
  type = "button",
  disabled,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof linkVariants>) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        linkVariants({ variant, className }),
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
      )}
      {...props}
    />
  );
}

export default Link;
export { Link, LinkButton, linkVariants };
