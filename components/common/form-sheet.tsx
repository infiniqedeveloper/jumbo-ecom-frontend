"use client";

import type { FormEvent, ReactNode } from "react";

import CommonSheet from "@/components/common/common-sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface IProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  title: string;
  header?: ReactNode;
  children: ReactNode;
  className?: string;
  footerClassName?: string;
  footerButtonClassName?: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  cancelLabel?: string;
  submitLabel?: string;
  isLoading?: boolean;
}

const DEFAULT_FOOTER_BUTTON_CLASS_NAME =
  "h-7 w-auto shrink-0 items-center justify-center rounded-lg px-2.5 text-xs sm:h-8 sm:px-3 sm:text-sm";

export default function FormSheet({
  open,
  setOpen,
  title,
  header,
  children,
  className,
  footerClassName,
  footerButtonClassName,
  onSubmit,
  cancelLabel = "Cancel",
  submitLabel = "Save",
  isLoading = false,
}: IProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();

    if (isLoading) return;

    onSubmit(event);
  };

  return (
    <CommonSheet
      open={open}
      setOpen={setOpen}
      title={title}
      header={header}
      className={cn(
        "w-full data-[side=right]:sm:max-w-[420px] sm:max-w-[420px]",
        className,
      )}
      bodyClassName="flex min-h-0 flex-1 flex-col overflow-hidden p-0"
    >
      <form
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
        noValidate
        onSubmit={handleSubmit}
      >
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>

        <div
          className={cn(
            "flex shrink-0 items-center justify-end gap-2 border-t border-border px-5 py-3",
            footerClassName,
          )}
        >
          <Button
            type="button"
            size="sm"
            className={cn(
              DEFAULT_FOOTER_BUTTON_CLASS_NAME,
              "border border-border bg-background text-foreground shadow-none hover:bg-muted",
              footerButtonClassName,
            )}
            disabled={isLoading}
            onClick={() => setOpen(false)}
          >
            {cancelLabel}
          </Button>
          <Button
            type="submit"
            size="sm"
            className={cn(
              DEFAULT_FOOTER_BUTTON_CLASS_NAME,
              "bg-brand-primary text-white hover:bg-brand-primary/90",
              footerButtonClassName,
            )}
            isLoading={isLoading}
            disabled={isLoading}
          >
            {submitLabel}
          </Button>
        </div>
      </form>
    </CommonSheet>
  );
}
