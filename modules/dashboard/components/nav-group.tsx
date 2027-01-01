"use client";

import { useEffect, useState } from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";

import {
  isHrefActive,
  isMenuItemAllowed,
  type MenuGroupItem,
  type MenuSubItem,
} from "../helpers/menu-items";
import NavItem from "./nav-item";

interface IProps {
  title: string;
  icon: LucideIcon;
  items: MenuSubItem[];
  pathname: string;
  collapsed?: boolean;
  onNavigate?: () => void;
  activePrefix?: string;
  activeTone?: MenuGroupItem["activeTone"];
  defaultOpen?: boolean;
}

function TreeConnector({ isLast }: { isLast: boolean }) {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-4">
      {isLast ? (
        <span className="absolute top-0 left-0 h-1/2 w-4 rounded-bl-[12px] border-b-2 border-l-2 border-brand-secondary/35" />
      ) : (
        <>
          <span className="absolute inset-y-0 left-0 w-0.5 bg-brand-secondary/35" />
          <span className="absolute top-[calc(50%-10px)] left-0 h-2.5 w-4 rounded-bl-[12px] border-b-2 border-l-2 border-brand-secondary/35" />
        </>
      )}
    </span>
  );
}

export default function NavGroup({
  title,
  icon: Icon,
  items,
  pathname,
  collapsed = false,
  onNavigate,
  activePrefix,
  activeTone,
  defaultOpen = false,
}: IProps) {
  const { user, userRole } = useAuth();
  const roleSlug = userRole?.slug ?? user?.role?.slug ?? null;
  const visibleItems = items.filter((item) => isMenuItemAllowed(item, roleSlug));
  const hasActiveChild =
    visibleItems.some((item) => isHrefActive(item.href, pathname)) ||
    (activePrefix ? isHrefActive(activePrefix, pathname) : false);
  const activeGroupClassName =
    activeTone === "brand" ? "text-brand-primary" : "text-foreground";
  const [isOpen, setIsOpen] = useState(defaultOpen || hasActiveChild);

  useEffect(() => {
    if (hasActiveChild) {
      setIsOpen(true);
    }
  }, [hasActiveChild]);

  useEffect(() => {
    if (collapsed) {
      setIsOpen(false);
    } else if (defaultOpen || hasActiveChild) {
      setIsOpen(true);
    }
  }, [collapsed, defaultOpen, hasActiveChild]);

  const renderItems = () => (
    <ul className="mt-0.5 ml-[19px]">
      {visibleItems.map((item, index) => {
        const isLast = index === visibleItems.length - 1;

        return (
          <li key={item.href} className="relative pl-5">
            <TreeConnector isLast={isLast} />
            <NavItem
              href={item.href}
              label={item.title}
              icon={item.icon}
              active={isHrefActive(item.href, pathname)}
              variant="sub"
              onClick={onNavigate}
            />
          </li>
        );
      })}
    </ul>
  );

  if (collapsed) {
    return (
      <div className="group/nav relative flex justify-center">
        <button
          type="button"
          title={title}
          className={cn(
            "inline-flex size-10 cursor-pointer items-center justify-center rounded-lg transition-colors",
            hasActiveChild
              ? "bg-card text-brand-primary shadow-sm ring-1 ring-border"
              : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
          )}
        >
          <Icon className="size-[18px] shrink-0" strokeWidth={1.75} />
        </button>

        <div
          className={cn(
            "pointer-events-none absolute top-0 left-full z-50 pl-2 opacity-0 transition-opacity",
            "group-hover/nav:pointer-events-auto group-hover/nav:opacity-100",
          )}
        >
          <div className="min-w-48 rounded-xl border border-border bg-card p-2 shadow-lg">
            <p className="px-2.5 py-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {title}
            </p>
            {renderItems()}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className={cn(
          "flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition-colors",
          "hover:bg-muted/60",
          hasActiveChild ? activeGroupClassName : "text-muted-foreground",
        )}
      >
        <Icon className="size-[18px] shrink-0" strokeWidth={1.75} />
        <span className="flex-1 truncate">{title}</span>
        <ChevronDown
          className={cn(
            "size-3.5 shrink-0 text-muted-foreground transition-transform duration-200",
            isOpen && "rotate-180",
          )}
          strokeWidth={2}
        />
      </button>

      {isOpen && renderItems()}
    </div>
  );
}
