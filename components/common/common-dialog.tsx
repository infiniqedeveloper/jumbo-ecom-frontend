"use client";

import type { ReactNode } from "react";

import CloseIcon from "@/components/common/close-icon";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface IProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  children: ReactNode;
  title?: string;
  header?: ReactNode;
  headerVisible?: boolean;
  className?: string;
  bodyClassName?: string;
}

export default function CommonDialog({
  open,
  setOpen,
  children,
  title,
  header,
  headerVisible = true,
  className,
  bodyClassName,
}: IProps) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton={false}
        className={cn("grid min-w-0 gap-0 overflow-hidden p-0", className)}
      >
        {headerVisible ? (
          <div className="flex min-w-0 shrink-0 items-center justify-between gap-2 overflow-hidden border-b border-border px-4 py-3">
            {header ? (
              <div className="flex min-w-0 flex-1 items-center gap-2">{header}</div>
            ) : (
              <DialogTitle className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">
                {title}
              </DialogTitle>
            )}
            {header ? (
              <DialogTitle className="sr-only">{title || "Dialog"}</DialogTitle>
            ) : null}
            <CloseIcon
              onClick={() => setOpen(false)}
              className="relative size-6 shrink-0"
              aria-label="Close"
            />
          </div>
        ) : (
          <DialogTitle className="sr-only">{title || "Dialog"}</DialogTitle>
        )}

        <div className={cn("min-w-0 overflow-hidden p-4", bodyClassName)}>
          {children}
        </div>
      </DialogContent>
    </Dialog>
  );
}
