"use client";

import type { FormEvent, ReactNode } from "react";

import CommonDialog from "@/components/common/common-dialog";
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
  "h-8 w-auto shrink-0 rounded-lg px-4 text-sm font-medium shadow-sm";

export default function FormDialog({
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
    <CommonDialog
      open={open}
      setOpen={setOpen}
      title={title}
      header={header}
      className={cn(
        "flex max-h-[min(92dvh,calc(100dvh-2rem))] flex-col overflow-hidden",
        className,
      )}
      bodyClassName="flex min-h-0 flex-auto flex-col overflow-hidden p-0"
    >
      <form
        className="flex min-h-0 flex-auto flex-col overflow-hidden"
        noValidate
        onSubmit={handleSubmit}
      >
        <div className="min-h-0 flex-auto overflow-y-auto p-4">{children}</div>

        <div
          className={cn(
            "flex shrink-0 items-center justify-center gap-2 border-t border-border px-4 py-3",
            footerClassName,
          )}
        >
          <Button
            type="button"
            size="sm"
            className={cn(
              DEFAULT_FOOTER_BUTTON_CLASS_NAME,
              "border border-border bg-background text-foreground hover:bg-muted",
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
    </CommonDialog>
  );
}
