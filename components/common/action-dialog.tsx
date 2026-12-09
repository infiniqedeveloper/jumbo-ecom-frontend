"use client";

import type { ReactNode } from "react";
import { Loader2 } from "lucide-react";

import CommonDialog from "@/components/common/common-dialog";
import { cn } from "@/lib/utils";

export interface ActionDialogButtonConfig {
  label: string;
  onClick: () => void;
  isLoading?: boolean;
  disabled?: boolean;
}

interface IProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  /** Used for the dialog accessibility title (sr-only when header is hidden). */
  title: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  secondaryButton?: ActionDialogButtonConfig;
  primaryButton: ActionDialogButtonConfig & {
    variant?: "destructive" | "default";
  };
  footerSize?: "default" | "sm";
}

const FOOTER_SIZE_CLASS = {
  default: "gap-2 px-4 py-3",
  sm: "gap-2 px-3 py-2.5",
} as const;

const FOOTER_BUTTON_SIZE_CLASS = {
  default: "h-10 min-h-10 max-h-10 px-4 text-sm leading-none",
  sm: "h-8 min-h-8 max-h-8 px-3 text-xs leading-none",
} as const;

const FOOTER_BUTTON_BASE_CLASS =
  "box-border inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-solid font-medium whitespace-nowrap select-none disabled:cursor-not-allowed disabled:opacity-60";

interface FooterButtonProps {
  label: string;
  onClick: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  footerSize: "default" | "sm";
  className?: string;
}

function ActionDialogFooterButton({
  label,
  onClick,
  isLoading = false,
  disabled = false,
  footerSize,
  className,
}: FooterButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={onClick}
      className={cn(
        FOOTER_BUTTON_BASE_CLASS,
        FOOTER_BUTTON_SIZE_CLASS[footerSize],
        className,
      )}
    >
      {isLoading ? (
        <Loader2
          className={cn("animate-spin", footerSize === "sm" ? "size-3.5" : "size-4")}
          aria-hidden
        />
      ) : null}
      {label}
    </button>
  );
}

export default function ActionDialog({
  open,
  setOpen,
  title,
  children,
  className,
  contentClassName,
  secondaryButton,
  primaryButton,
  footerSize = "default",
}: IProps) {
  const {
    label: secondaryLabel = "Cancel",
    onClick: onSecondaryClick,
    isLoading: isSecondaryLoading = false,
    disabled: isSecondaryDisabled = false,
  } = secondaryButton ?? {};

  const {
    label: primaryLabel,
    onClick: onPrimaryClick,
    variant: primaryVariant = "destructive",
    isLoading: isPrimaryLoading = false,
    disabled: isPrimaryDisabled = false,
  } = primaryButton;

  const isFooterBusy = isSecondaryLoading || isPrimaryLoading;

  const handleSecondaryClick = () => {
    if (isFooterBusy) return;

    if (onSecondaryClick) {
      onSecondaryClick();
      return;
    }
    setOpen(false);
  };

  const handlePrimaryClick = () => {
    if (isFooterBusy || isPrimaryDisabled) return;
    onPrimaryClick();
  };

  return (
    <CommonDialog
      open={open}
      setOpen={setOpen}
      title={title}
      headerVisible={false}
      className={cn("sm:max-w-md", className)}
      bodyClassName="flex flex-col p-0"
    >
      <div
        className={cn(
          "flex w-full min-w-0 flex-col items-center gap-2 overflow-hidden px-6 py-6 text-center break-words",
          contentClassName,
        )}
      >
        {children}
      </div>

      <div
        className={cn(
          "grid min-w-0 grid-cols-2 border-t border-border",
          FOOTER_SIZE_CLASS[footerSize],
        )}
      >
        <ActionDialogFooterButton
          label={secondaryLabel}
          footerSize={footerSize}
          isLoading={isSecondaryLoading}
          disabled={isFooterBusy || isSecondaryDisabled}
          onClick={handleSecondaryClick}
          className="w-full border-border bg-background text-foreground hover:brightness-[0.97] disabled:hover:brightness-100"
        />
        <ActionDialogFooterButton
          label={primaryLabel}
          footerSize={footerSize}
          isLoading={isPrimaryLoading}
          disabled={isFooterBusy || isPrimaryDisabled}
          onClick={handlePrimaryClick}
          className={
            primaryVariant === "destructive"
              ? "w-full border-destructive bg-destructive text-white hover:brightness-90 disabled:hover:brightness-100"
              : "w-full border-brand-primary bg-brand-primary text-white hover:brightness-90 disabled:hover:brightness-100"
          }
        />
      </div>
    </CommonDialog>
  );
}
