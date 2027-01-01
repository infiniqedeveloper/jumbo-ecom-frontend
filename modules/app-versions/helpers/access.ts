export const APP_VERSION_MANAGEMENT_ROLE_SLUG = "super-admin";

export function canManageAppVersions(roleSlug?: string | null) {
  return roleSlug === APP_VERSION_MANAGEMENT_ROLE_SLUG;
}
