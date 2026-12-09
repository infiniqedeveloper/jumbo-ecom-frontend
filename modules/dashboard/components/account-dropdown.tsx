"use client";

import { LogOut, Phone } from "lucide-react";

import CoolImage from "@/components/common/cool-image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/providers/auth-provider";
import { cn } from "@/lib/utils";

interface IProps {
  /** When true, omit left border/padding — use when parent provides a divider. */
  plainTrigger?: boolean;
}

const formatIndianContact = (value: string) => {
  const digits = value.replace(/\D/g, "");
  const normalized =
    digits.startsWith("91") && digits.length > 10 ? digits.slice(-10) : digits;

  if (normalized.length !== 10) {
    return value;
  }

  return `+91 ${normalized.slice(0, 5)} ${normalized.slice(5)}`;
};

export default function AccountDropdown({ plainTrigger = false }: IProps) {
  const { user, logout } = useAuth();

  if (!user) {
    return null;
  }

  const fullName = user.name;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "flex cursor-pointer items-center gap-3 rounded-lg outline-none transition hover:opacity-90 focus:outline-none focus-visible:outline-none",
          !plainTrigger && "border-l border-border pl-3",
        )}
      >
        <CoolImage
          alt={fullName}
          width={44}
          height={44}
          className="size-11 rounded-full border-2 border-brand-primary/20 object-cover"
        />

        <div className="hidden text-left md:block">
          <p className="text-base leading-none font-bold text-foreground">
            {fullName}
          </p>
          <p className="mt-0.5 text-sm leading-none font-normal text-muted-foreground">
            {user.role?.name}
          </p>
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="animate-in fade-in-0 zoom-in-95 w-64 overflow-hidden rounded-xl border border-border bg-card p-0 shadow-sm ring-0 duration-150"
      >
        <div className="space-y-2 border-b border-border bg-card p-2">
          <div className="px-1 md:hidden">
            <p className="text-sm leading-none font-semibold text-foreground">
              {fullName}
            </p>
            <p className="mt-0.5 text-xs leading-none text-muted-foreground">
              {user.role?.name}
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/80 px-3 py-2">
            <Phone size={15} className="text-foreground" />
            <span className="text-sm font-medium text-foreground/80">
              {formatIndianContact(user.contactNo)}
            </span>
          </div>
        </div>

        <DropdownMenuItem
          variant="destructive"
          className="group mx-2 my-1 flex cursor-pointer items-center gap-3 rounded-xl px-4 text-sm font-medium transition-all hover:shadow-sm"
          onClick={(event) => {
            event.preventDefault();
            void logout();
          }}
        >
          <div className="rounded-md bg-destructive/10 p-1.5 transition group-hover:bg-destructive/20">
            <LogOut size={16} className="text-destructive" />
          </div>
          <span className="text-destructive transition group-hover:translate-x-[2px]">
            Logout
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
