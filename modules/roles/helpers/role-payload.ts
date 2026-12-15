import type { CreateRoleRequest } from "@/types/roles";

import type { RoleFormValues } from "./validation-schemas";

export function toRolePayload(values: RoleFormValues): CreateRoleRequest {
  return {
    name: values.name.trim(),
    slug: values.slug.trim(),
  };
}
