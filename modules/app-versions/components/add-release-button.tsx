"use client";

import { ArrowUp, ChevronsUp, Plus, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import {
  APP_VERSION_BUMP_OPTIONS,
  type AppVersionBump,
} from "@/modules/app-versions/helpers/version";

const BUMP_ICONS = {
  major: ChevronsUp,
  minor: ArrowUp,
  patch: Wrench,
} as const;

interface IProps {
  onSelectBump: (bump: AppVersionBump) => void;
  className?: string;
  isLabelVisible?: boolean;
}

export default function AddReleaseButton({
  onSelectBump,
  className,
  isLabelVisible = false,
}: IProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            size="sm"
            aria-label="Add release"
            className={cn(
              "h-8 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg text-sm",
              isLabelVisible
                ? "w-auto px-3"
                : "size-8 p-0 sm:h-8 sm:w-auto sm:px-3",
              className,
            )}
          />
        }
      >
        <Plus className="size-4 shrink-0" aria-hidden="true" />
        <span className={isLabelVisible ? "inline" : "hidden sm:inline"}>
          Add Release
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={6}
        className="w-max min-w-32 rounded-lg bg-background p-1 shadow-md ring-1 ring-foreground/10"
      >
        {APP_VERSION_BUMP_OPTIONS.map((option) => {
          const Icon = BUMP_ICONS[option.value];

          return (
            <DropdownMenuItem
              key={option.value}
              onClick={() => onSelectBump(option.value)}
              className="cursor-pointer gap-2 rounded-md px-2 py-1.5 text-xs font-medium text-foreground"
            >
              <Icon
                className="size-3.5 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              {option.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
