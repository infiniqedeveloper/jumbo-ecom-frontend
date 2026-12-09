"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import type { LucideProps } from "lucide-react";

import { cn } from "@/lib/utils";

interface IProps {
  href: string;
  label: string;
  icon?: ComponentType<LucideProps>;
  active: boolean;
  collapsed?: boolean;
  variant?: "link" | "sub";
  onClick?: () => void;
  className?: string;
}

export default function NavItem({
  href,
  label,
  icon: Icon,
  active,
  collapsed = false,
  variant = "link",
  onClick,
  className,
}: IProps) {
  if (variant === "sub") {
    return (
      <Link
        href={href}
        onClick={onClick}
        title={label}
        className={cn(
          "relative z-10 flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          active
            ? "bg-card font-medium text-brand-primary shadow-sm ring-1 ring-border"
            : "text-foreground/80 hover:bg-muted/60 hover:text-foreground",
          className,
        )}
      >
        {Icon ? (
          <Icon
            className={cn(
              "size-4 shrink-0",
              active ? "text-brand-primary" : "text-muted-foreground",
            )}
            strokeWidth={1.75}
          />
        ) : null}
        <span className="truncate">{label}</span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      title={label}
      className={cn(
        "inline-flex w-full cursor-pointer items-center whitespace-nowrap rounded-lg text-sm font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        collapsed ? "justify-center p-2.5" : "gap-2.5 px-2.5 py-2",
        active
          ? "bg-card text-brand-primary shadow-sm ring-1 ring-border"
          : "text-foreground/80 hover:bg-muted/60 hover:text-foreground",
        className,
      )}
    >
      {Icon ? (
        <Icon
          className={cn(
            "size-[18px] shrink-0",
            active ? "text-brand-primary" : "text-muted-foreground",
          )}
          strokeWidth={1.75}
        />
      ) : null}

      {!collapsed && <span className="truncate">{label}</span>}
    </Link>
  );
}
