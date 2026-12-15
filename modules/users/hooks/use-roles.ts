"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getRoles } from "@/services/roles";

export function useRoles(enabled: boolean) {
  const { data, isFetching } = useQuery({
    queryKey: queryKeys.roles.list(),
    queryFn: ({ signal }) => getRoles(undefined, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching : false,
    roles: data?.data ?? [],
  };
}
