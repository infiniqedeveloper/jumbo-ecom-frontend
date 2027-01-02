"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";

import {
  isMenuItemActive,
  isMenuItemAllowed,
  menuItems,
} from "../helpers/menu-items";
import NavGroup from "./nav-group";
import NavItem from "./nav-item";
import SidebarCollapseButton from "./sidebar-collapse-button";

interface IProps {
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

export default function Sidebar({
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  onMobileClose,
}: IProps) {
  const pathname = usePathname();
  const { userRole } = useAuth();
  const visibleMenuItems = menuItems
    .filter((item) => isMenuItemAllowed(item.allowedRoleSlugs, userRole?.slug))
    .map((item) => {
      if (item.type !== "group") return item;

      return {
        ...item,
        children: item.children.filter((child) =>
          isMenuItemAllowed(child.allowedRoleSlugs, userRole?.slug),
        ),
      };
    })
    .filter((item) => item.type !== "group" || item.children.length > 0);

  useEffect(() => {
    onMobileClose();
  }, [pathname, onMobileClose]);

  useEffect(() => {
    if (!isMobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileOpen]);

  const renderNav = ({
    collapsed,
    onNavigate,
  }: {
    collapsed: boolean;
    onNavigate?: () => void;
  }) => (
    <ul className="space-y-0.5">
      {visibleMenuItems.map((item) => (
        <li key={item.title}>
          {item.type === "link" ? (
            <NavItem
              href={item.href}
              label={item.title}
              icon={item.icon}
              active={isMenuItemActive(item, pathname)}
              collapsed={collapsed}
              onClick={onNavigate}
              className="w-full"
            />
          ) : (
            <NavGroup
              title={item.title}
              icon={item.icon}
              items={item.children}
              pathname={pathname}
              collapsed={collapsed}
              onNavigate={onNavigate}
              activePrefix={item.activePrefix}
              activeTone={item.activeTone}
              defaultOpen={item.defaultOpen}
            />
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <aside
        className={cn(
          "relative z-20 hidden h-full shrink-0 flex-col border-r border-border bg-gradient-to-b from-brand-primary-light via-brand-primary-light/50 to-background transition-all duration-300 md:flex",
          isCollapsed
            ? "overflow-visible md:w-16 lg:w-20"
            : "overflow-visible md:w-52 lg:w-60",
        )}
      >
        <nav
          className={cn(
            "flex-1 p-2 md:p-3",
            isCollapsed ? "overflow-visible" : "overflow-y-auto",
          )}
        >
          {renderNav({ collapsed: isCollapsed })}
        </nav>

        <SidebarCollapseButton
          isCollapsed={isCollapsed}
          onToggle={() => setIsCollapsed(!isCollapsed)}
          className="absolute top-1/2 -right-4 z-30 hidden -translate-y-1/2 md:flex"
        />
      </aside>

      <div
        className={cn(
          "fixed inset-0 z-40 md:hidden",
          isMobileOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!isMobileOpen}
      >
        <button
          type="button"
          aria-label="Close navigation menu"
          className={cn(
            "absolute inset-0 cursor-pointer bg-brand-secondary/40 transition-opacity duration-300",
            isMobileOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={onMobileClose}
        />

        <aside
          className={cn(
            "absolute inset-y-0 left-0 flex w-[min(18rem,85vw)] flex-col border-r border-border bg-gradient-to-b from-brand-primary-light via-brand-primary-light to-background shadow-xl transition-transform duration-300",
            isMobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <p className="text-sm font-semibold text-brand-secondary">Menu</p>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={onMobileClose}
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-brand-secondary transition-colors hover:bg-muted"
            >
              <X className="size-4" strokeWidth={2} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto p-3">
            {renderNav({ collapsed: false, onNavigate: onMobileClose })}
          </nav>
        </aside>
      </div>
    </>
  );
}
