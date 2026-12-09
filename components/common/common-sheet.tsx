"use client";

import type { ReactNode } from "react";

import CloseIcon from "@/components/common/close-icon";
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface IProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  children: ReactNode;
  title?: string;
  header?: ReactNode;
  headerVisible?: boolean;
  footer?: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export default function CommonSheet({
  open,
  setOpen,
  children,
  title,
  header,
  headerVisible = true,
  footer,
  className,
  bodyClassName,
}: IProps) {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        showCloseButton={false}
        className={cn("h-full gap-0 overflow-hidden p-0", className)}
      >
        {headerVisible ? (
          <div className="flex shrink-0 items-start justify-between gap-3 border-b border-border px-5 py-4">
            {header ? (
              <div className="min-w-0 flex-1">{header}</div>
            ) : (
              <SheetTitle className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">
                {title}
              </SheetTitle>
            )}
            {header ? (
              <SheetTitle className="sr-only">{title || "Sheet"}</SheetTitle>
            ) : null}
            <CloseIcon
              onClick={() => setOpen(false)}
              className="relative top-0.5 size-7 shrink-0"
              aria-label="Close"
            />
          </div>
        ) : (
          <SheetTitle className="sr-only">{title || "Sheet"}</SheetTitle>
        )}

        <div
          className={cn("min-h-0 flex-1 overflow-y-auto p-4", bodyClassName)}
        >
          {children}
        </div>

        {footer ? (
          <div className="sticky bottom-0 shrink-0 border-t border-border bg-popover px-4 py-3">
            {footer}
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
