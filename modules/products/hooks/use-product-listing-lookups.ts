"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import {
  toCategoryNameMap,
  toUnitLabelMap,
} from "@/modules/products/helpers/product-list-lookups";
import { getCategories } from "@/services/categories";
import { getUnits } from "@/services/units";

export function useProductListingLookups(enabled: boolean) {
  const categoriesQuery = useQuery({
    queryKey: [...queryKeys.categories.all[0], "lookup"],
    queryFn: ({ signal }) => getCategories(undefined, signal),
    enabled,
  });
  const unitsQuery = useQuery({
    queryKey: [...queryKeys.units.all[0], "lookup"],
    queryFn: ({ signal }) => getUnits(undefined, signal),
    enabled,
  });

  return {
    categoryNames: toCategoryNameMap(categoriesQuery.data?.data ?? []),
    unitLabels: toUnitLabelMap(unitsQuery.data?.data ?? []),
  };
}
