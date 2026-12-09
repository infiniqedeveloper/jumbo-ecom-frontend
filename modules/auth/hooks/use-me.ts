"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getMe } from "@/services/auth";

export const useMe = (enabled: boolean) => {
  const { data, refetch, isLoading } = useQuery({
    queryKey: queryKeys.me.profile(),
    queryFn: ({ signal }) => getMe(signal),
    enabled,
  });

  return {
    profile: data?.data ?? null,
    isLoading: enabled ? isLoading : false,
    refetchProfile: refetch,
  };
};
