import type { QueryKey } from "@tanstack/react-query";

import type { GetBrandsParams } from "@/types/brands";
import type { GetCategoriesParams } from "@/types/categories";

export const queryKeys = Object.freeze({
  me: {
    all: [["me"]] as QueryKey[],
    profile: () => ["me", "profile"] as const,
  },
  categories: {
    all: [["categories"]] as QueryKey[],
    list: (params: GetCategoriesParams) =>
      ["categories", "list", params] as const,
    statistics: () => ["categories", "statistics"] as const,
  },
  brands: {
    all: [["brands"]] as QueryKey[],
    list: (params: GetBrandsParams) => ["brands", "list", params] as const,
    statistics: () => ["brands", "statistics"] as const,
  },
});
