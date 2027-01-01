"use client";

import PageBreadcrumb from "@/components/common/page-breadcrumb";
import PageTitle from "@/components/common/page-title";
import { Button } from "@/components/ui/button";

interface IProps {
  onPreview: () => void;
  onAddRelease: () => void;
}

export default function AppVersionsHeader({ onPreview, onAddRelease }: IProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0 flex-1">
        <PageBreadcrumb items={[{ label: "App Version Management" }]} />
        <PageTitle
          className="mt-2"
          title="App Version Management"
          description="Manage Android and iOS store settings, maintenance, and releases."
        />
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 w-auto rounded-lg px-3 text-sm"
          onClick={onPreview}
        >
          Preview
        </Button>
        <Button
          type="button"
          size="sm"
          className="h-8 w-auto rounded-lg px-3 text-sm"
          onClick={onAddRelease}
        >
          Add Release
        </Button>
      </div>
    </div>
  );
}
