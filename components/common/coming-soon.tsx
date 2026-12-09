"use client";

import type { ReactNode } from "react";
import { Clock } from "lucide-react";

import NoData from "@/components/common/no-data";

interface IProps {
  title: string;
  header?: ReactNode;
}

export default function ComingSoon({ title, header }: IProps) {
  return (
    <div className="flex h-full min-h-full flex-col">
      {header ?? (
        <div className="border-b border-border px-4 py-3">
          <h1 className="truncate text-base font-semibold text-foreground">
            {title}
          </h1>
        </div>
      )}
      <NoData
        title="Coming Soon"
        description="This page is not available yet."
        icon={Clock}
        className="min-h-0 flex-1"
      />
    </div>
  );
}
