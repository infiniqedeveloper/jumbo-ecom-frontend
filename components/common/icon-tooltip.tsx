"use client";

import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import ResponsiveTooltip from "./responsive-tooltip";

interface IProps {
  icon: LucideIcon;
  label: string;
  tooltip: string;
  className?: string;
  iconClassName?: string;
  onClick?: () => void;
}

export default function IconTooltip({
  icon: Icon,
  label,
  tooltip,
  className,
  iconClassName,
  onClick,
}: IProps) {
  return (
    <ResponsiveTooltip
      label={label}
      tooltip={tooltip}
      className={cn("size-5 rounded-full", className)}
      onClick={onClick}
    >
      <Icon
        className={cn("icon-tooltip-icon size-3.5", iconClassName)}
        aria-hidden
      />
    </ResponsiveTooltip>
  );
}
