"use client";

import { Menu } from "lucide-react";

import CoolImage from "@/components/common/cool-image";

import AccountDropdown from "./account-dropdown";

interface IProps {
  onMenuClick?: () => void;
}

export default function Header({ onMenuClick }: IProps) {
  return (
    <header className="z-30 shrink-0 border-b border-border bg-background px-4 py-3 sm:px-6 md:px-8 lg:px-10">
      <div className="flex w-full min-w-0 items-center justify-between gap-3 sm:gap-4">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={onMenuClick}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-brand-secondary transition-colors hover:bg-muted md:hidden"
          >
            <Menu className="size-5" strokeWidth={2} />
          </button>

          <CoolImage
            src="/images/logo1.png"
            alt="Jumbo"
            width={1920}
            height={1080}
            className="h-10 w-auto rounded-lg border border-border bg-card object-contain p-0.5 shadow-none sm:h-12"
          />
        </div>

        <div className="flex min-w-0 flex-1 basis-0 items-center justify-end gap-3 sm:gap-4 md:gap-6">
          <div className="relative shrink-0">
            <AccountDropdown plainTrigger />
          </div>
        </div>
      </div>
    </header>
  );
}
