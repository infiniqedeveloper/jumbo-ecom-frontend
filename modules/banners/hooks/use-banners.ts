"use client";

import { useIsMutating, useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getBanners } from "@/services/banners";
import type { GetBannersParams } from "@/types/banners";

import { BANNER_STATUS_MUTATION_KEY } from "./use-toggle-banner-status";

export function useBanners(params: GetBannersParams, enabled: boolean) {
  const isStatusUpdating =
    useIsMutating({ mutationKey: BANNER_STATUS_MUTATION_KEY }) > 0;
  const { data, isFetching, isPending } = useQuery({
    queryKey: queryKeys.banners.list(params),
    queryFn: ({ signal }) => getBanners(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching && !isStatusUpdating : false,
    isPending,
    banners: data?.data ?? [],
    total: data?.meta?.total ?? 0,
  };
}
