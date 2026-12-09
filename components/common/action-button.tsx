"use client";

import * as React from "react";
import { Loader2, type LucideIcon } from "lucide-react";

import CoolImage from "@/components/common/cool-image";
import CountBadge from "@/components/common/count-badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const SHAPE_STYLES = {
  circle: "rounded-full",
  square: "rounded-md",
  rounded: "rounded-lg",
} as const;

const VARIANT_STYLES = {
  default:
    "border-border bg-background text-foreground hover:bg-muted",
  muted:
    "border-transparent bg-muted text-muted-foreground hover:bg-muted/80",
  outline:
    "border-border bg-transparent text-foreground hover:bg-muted",
  ghost:
    "border-transparent bg-transparent text-foreground hover:bg-muted",
  destructive:
    "border-destructive/20 bg-background text-destructive hover:bg-destructive/10",
} as const;

export interface ActionMenuItem {
  label: string;
  icon?: LucideIcon;
  imageSrc?: string;
  disabled?: boolean;
  destructive?: boolean;
  onClick: () => void;
}

const SIZE_STYLES = {
  default: "size-9",
  sm: "size-8",
} as const;

const ICON_SIZE_STYLES = {
  default: "size-4",
  sm: "size-3.5",
} as const;

const ICON_PX = {
  default: 16,
  sm: 14,
} as const;

interface IProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "size"> {
  icon?: LucideIcon;
  imageSrc?: string;
  variant?: keyof typeof VARIANT_STYLES;
  shape?: keyof typeof SHAPE_STYLES;
  size?: keyof typeof SIZE_STYLES;
  iconClassName?: string;
  iconStrokeWidth?: number;
  menuItems?: ActionMenuItem[];
  menuContentClassName?: string;
  menuOpen?: boolean;
  onMenuOpenChange?: (open: boolean) => void;
  loading?: boolean;
  tooltip?: string;
  isSelectedHighlighted?: boolean;
  count?: number;
}

const ActionButton = React.forwardRef<HTMLButtonElement, IProps>(
  (
    {
      icon: Icon,
      imageSrc,
      variant = "default",
      shape = "circle",
      size = "default",
      className,
      iconClassName,
      iconStrokeWidth = variant === "muted" ? 2 : undefined,
      type = "button",
      menuItems,
      menuContentClassName,
      menuOpen,
      onMenuOpenChange,
      loading = false,
      disabled,
      onClick,
      tooltip,
      isSelectedHighlighted = false,
      count,
      ...props
    },
    ref,
  ) => {
    const isDisabled = Boolean(disabled || loading);
    const hasMenu = Boolean(menuItems?.length);
    const iconSizeClassName = ICON_SIZE_STYLES[size];
    const iconPx = ICON_PX[size];
    const resolvedStrokeWidth =
      iconStrokeWidth ?? (isSelectedHighlighted ? 2.25 : undefined);

    const icon = loading ? (
      <Loader2 className={cn(iconSizeClassName, "animate-spin", iconClassName)} />
    ) : imageSrc ? (
      <CoolImage
        src={imageSrc}
        alt=""
        width={iconPx}
        height={iconPx}
        className={cn(iconSizeClassName, "object-contain", iconClassName)}
      />
    ) : Icon ? (
      <Icon
        className={cn(iconSizeClassName, iconClassName)}
        strokeWidth={resolvedStrokeWidth}
        aria-hidden
      />
    ) : null;

    const showBadge = typeof count === "number" && count > 0;
    const buttonClassName = cn(
      "inline-flex shrink-0 cursor-pointer items-center justify-center border transition-[color,background-color,border-color,box-shadow] duration-200",
      "disabled:cursor-not-allowed disabled:opacity-60",
      SIZE_STYLES[size],
      SHAPE_STYLES[shape],
      VARIANT_STYLES[variant],
      isSelectedHighlighted &&
        "border-brand-primary/40 bg-brand-primary/10 text-brand-primary shadow-[0_8px_16px_-8px_rgba(69,184,102,0.55)] hover:bg-brand-primary/15 [&_svg]:text-brand-primary",
      showBadge && "relative overflow-visible",
      className,
    );
    const badge = showBadge ? (
      <CountBadge
        count={count}
        size={size}
        className="pointer-events-none absolute top-1 right-0 z-10 -translate-y-1/2 translate-x-1/2 shadow-sm ring-2 ring-background"
      />
    ) : null;

    if (!hasMenu) {
      return (
        <button
          ref={ref}
          type={type}
          disabled={isDisabled}
          title={tooltip}
          onClick={loading ? undefined : onClick}
          className={buttonClassName}
          {...props}
        >
          {icon}
          {badge}
        </button>
      );
    }

    return (
      <DropdownMenu
        open={menuOpen}
        onOpenChange={(open) => onMenuOpenChange?.(open)}
      >
        <DropdownMenuTrigger
          disabled={isDisabled}
          title={tooltip}
          className={buttonClassName}
          {...props}
        >
          {icon}
          {badge}
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          sideOffset={6}
          className={cn(
            "min-w-[9.5rem] rounded-xl border-border bg-background p-1.5 shadow-md",
            menuContentClassName,
          )}
        >
          {menuItems?.map((item) => {
            const ItemIcon = item.icon;

            return (
              <DropdownMenuItem
                key={item.label}
                disabled={item.disabled}
                variant={item.destructive ? "destructive" : "default"}
                onClick={(event) => {
                  event.stopPropagation();
                  item.onClick();
                }}
                className="cursor-pointer gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium sm:text-sm"
              >
                {item.imageSrc ? (
                  <CoolImage
                    src={item.imageSrc}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4 shrink-0 object-contain"
                  />
                ) : ItemIcon ? (
                  <ItemIcon className="size-4 shrink-0" aria-hidden />
                ) : null}

                {item.label}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
);

ActionButton.displayName = "ActionButton";

export default ActionButton;
