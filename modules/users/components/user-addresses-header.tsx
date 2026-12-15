"use client";

import { Plus } from "lucide-react";

import BackButton from "@/components/common/back-button";
import PageBreadcrumb from "@/components/common/page-breadcrumb";
import { Button } from "@/components/ui/button";

interface IProps {
  userName: string;
  title: string;
  description?: string;
  showAdd?: boolean;
  onBack: () => void;
  onAdd?: () => void;
}

export default function UserAddressesHeader({
  userName,
  title,
  description,
  showAdd = false,
  onBack,
  onAdd,
}: IProps) {
  return (
    <div className="flex items-start justify-between gap-3 pb-3 sm:gap-4">
      <div className="flex min-w-0 flex-1 items-start gap-2">
        <BackButton className="mt-0.5 shrink-0" onClick={onBack} />
        <div className="min-w-0 flex-1">
          <PageBreadcrumb
            className="flex-nowrap overflow-hidden text-[11px] leading-4 sm:flex-wrap sm:text-sm"
            items={[
              { label: "Users", href: "/users" },
              { label: userName },
              { label: "Addresses" },
            ]}
          />
          <h1 className="mt-2 min-w-0 text-lg font-semibold tracking-tight break-words text-foreground sm:text-xl lg:text-2xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-1 text-xs break-words text-muted-foreground sm:text-sm">
              {description}
            </p>
          ) : null}
        </div>
      </div>
      {showAdd ? (
        <Button
          type="button"
          size="sm"
          aria-label="New address"
          onClick={onAdd}
          className="size-9 shrink-0 cursor-pointer gap-2 rounded-lg bg-brand-primary px-0 text-sm text-white hover:bg-brand-primary/90 sm:h-9 sm:w-auto sm:px-3.5"
        >
          <Plus className="size-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Address</span>
        </Button>
      ) : null}
    </div>
  );
}
