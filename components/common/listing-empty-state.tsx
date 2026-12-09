import type { ReactNode } from "react";
import { FilterX, Inbox } from "lucide-react";

import { Button } from "@/components/ui/button";

import NoData from "./no-data";

interface IProps {
  hasActiveFilters: boolean;
  emptyTitle: string;
  filteredTitle: string;
  filteredDescription: string;
  action?: ReactNode;
  onResetFilters?: () => void;
}

export default function ListingEmptyState({
  hasActiveFilters,
  emptyTitle,
  filteredTitle,
  filteredDescription,
  action,
  onResetFilters,
}: IProps) {
  if (!hasActiveFilters) {
    return (
      <NoData title={emptyTitle} description="" icon={Inbox} action={action} />
    );
  }

  return (
    <NoData
      title={filteredTitle}
      description={filteredDescription}
      icon={FilterX}
      action={
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 w-auto rounded-lg border-border bg-background px-3 text-sm font-medium text-foreground shadow-sm hover:bg-muted"
          onClick={onResetFilters}
        >
          Reset filters
        </Button>
      }
    />
  );
}
