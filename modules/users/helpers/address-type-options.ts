import { Briefcase, Ellipsis, HardHat, Home, type LucideIcon } from "lucide-react";

import type { UserAddressType } from "@/types/user-addresses";

export const ADDRESS_TYPE_OPTIONS: { label: string; value: UserAddressType }[] =
  [
    { label: "Home", value: "HOME" },
    { label: "Work", value: "WORK" },
    { label: "Site", value: "SITE" },
    { label: "Other", value: "OTHER" },
  ];

export const ADDRESS_TYPE_ICONS: Record<UserAddressType, LucideIcon> = {
  HOME: Home,
  WORK: Briefcase,
  SITE: HardHat,
  OTHER: Ellipsis,
};
