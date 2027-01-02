import type { QueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";

export async function invalidateAppVersionQueries(
  queryClient: QueryClient,
  options?: { maintenance?: boolean },
) {
  const queryKeyGroups = [
    ...queryKeys.appVersions.all,
    ...queryKeys.appVersionHistory.all,
    ...(options?.maintenance ? queryKeys.appMaintenance.all : []),
  ];

  await Promise.all(
    queryKeyGroups.map((queryKey) =>
      queryClient.invalidateQueries({ queryKey }),
    ),
  );
}
