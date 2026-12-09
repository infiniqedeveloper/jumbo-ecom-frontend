---
name: next-create-api-hooks
description: >-
  Generate TanStack Query API hooks from a pasted or existing Jumbo service for
  any module: create, edit, delete, detail, list, infinite, toggle/status,
  upload, delete sub-resource, parametric/secondary queries, profile/me, and
  auth side-effect mutations. Always registers query keys under lib/query-keys.ts.
  Use for /next-create-api-hooks or when the user pastes a service and asks to
  create hooks (useCreate*, useEdit*, useDelete*, use*, useInfinite*, useToggle*,
  useUpload*, useSendOtp, form-schema hooks) or module hooks / query keys.
disable-model-invocation: true
---

# Create API Hooks (Jumbo / next)

Generate React Query hooks from a module service into
`modules/{entityKey}/hooks/`. Always update `lib/query-keys.ts` for any query
(and for mutations that invalidate).

Works with services from `/next-create-service` (`axiosAuth` / `axiosBase`,
`ApiResponse<T>`). Hooks call service named exports only — never reimplement
HTTP, Authorization, or env reads inside hooks.

## Project conventions (jumbo-main)

| Concern | Path / rule |
|---|---|
| Hooks dir | `modules/{entityKey}/hooks/` (plural kebab-case feature) |
| Hook files | **kebab-case** — `use-create-employee.ts` (export stays `useCreateEmployee`) |
| Service | `@/services/{entityKey}` — transport-only named exports |
| Types | `@/types/{entityKey}` + `@/types/base` (`ApiResponse`, `Meta`, `BaseParams`) |
| Query keys | `lib/query-keys.ts` → `queryKeys` |
| Invalidate helper | `lib/query.ts` → `invalidateQueries` |
| Error helper | `lib/error.ts` → `getErrorMessage` |
| Page size | `env.defaultPageSize` from `@/lib/config` |
| Toast | `sonner` (`toast.success` / `toast.error`) |
| React Query | `@tanstack/react-query` |
| Axios | Owned by services only (`axios-auth` / `axios-base`) — not in hooks |

Jumbo list/detail `data` is a **named wrapper**, not a bare array/object:

- List: `ApiResponse<EmployeesResponse>` → `data.data.employees`
- Detail: `ApiResponse<EmployeeResponse>` → `data.data.employee`

Do **not** use Infico scopes (`company/`, `platform/`) or Infico axios clients.

## User prompt format (verbatim)

When the user pastes service code and asks for hooks, treat requests in this form:

1. using this service create create hook named : use-create-employee.ts
2. using this service create edit hook named : use-edit-employee.ts
3. using this service create delete hook named : use-delete-employee.ts
4. using this service create detail hook named : use-employee.ts
5. using this service create listing hook named : use-employees.ts
6. using this service create infinite listing hook named : use-infinite-employees.ts

Also accept the same pattern for any other case (toggle, upload, delete photo, form schema, auth, etc.), e.g.:

7. using this service create toggle status hook named : use-toggle-employee-status.ts
8. using this service create upload hook named : use-upload-employee-profile-photo.ts
9. using this service create delete photo hook named : use-delete-employee-profile-photo.ts
10. using this service create form schema hook named : use-employee-custom-fields-form-schema.ts
11. using this service create auth hook named : use-send-otp.ts

If the user names a camelCase file (`useCreateEmployee.ts`), still **create** kebab-case (`use-create-employee.ts`). Export names stay camelCase (`useCreateEmployee`).

**Default when user pastes a service and says “create hooks” without a list:** scan every exported service function and generate the matching hook case for each (see Case catalog). Only skip functions the user explicitly excludes.

## Before generating

1. Infer naming from the entity (or from requested hook names):
   - `entityKey`: plural kebab-case — `employees`, `end-users`, `auth`
   - `Entity`: singular PascalCase — `Employee`
   - `Entities`: plural PascalCase — `Employees`
   - `entity`: singular camelCase — `employee`
   - `Action` / `Resource`: PascalCase from the service fn — `Status`, `ProfilePhoto`, `SendOtp`
   - Hook **file**: kebab-case from the export — `useCreateEmployee` → `use-create-employee.ts`
   - Hook **export**: camelCase — `useCreateEmployee` (unchanged)
2. Confirm project paths (fixed for jumbo-main — do not invent Infico paths):
   - Hooks: `modules/{entityKey}/hooks/`
   - Service: `@/services/{entityKey}`
   - Query keys: `lib/query-keys.ts`
   - Helpers: `lib/query.ts`, `lib/error.ts`, `env.defaultPageSize`
3. **Prerequisites** (create once if missing before writing feature hooks):
   - If `@tanstack/react-query` or `sonner` missing from `package.json` → install them (and ensure a `QueryClientProvider` exists under `providers/` / root layout)
   - If `lib/query-keys.ts`, `lib/query.ts`, or `lib/error.ts` missing → create the shared stubs (see [templates.md](templates.md) § Prerequisites)
4. Map each exported service function → one case in the Case catalog (by name + HTTP shape).
5. If a requested hook’s service function is missing, stop and ask — do not invent endpoints.
6. Import service fns from the service module — never redefine API calls inside hook files.
7. Unwrap Jumbo response wrappers (`data.data.{entityKey}` / `data.data.{entity}`), not Infico bare `data.data` arrays.

## Case catalog

| Case | Service signals | Hook file | Query keys |
|------|-----------------|-----------|------------|
| **Create** | `create*`, `provision*`, POST | `use-create-{entity}.ts` | invalidate `all` |
| **Edit** | `update{Entity}`, PATCH/PUT (full update) | `use-edit-{entity}.ts` | invalidate `all` |
| **Delete** | `delete{Entity}` (entity itself) | `use-delete-{entity}.ts` | invalidate `all` |
| **Detail** | `get{Entity}` / `get*ById` (single by id) | `use-{entity}.ts` | `detail(id)` + `enabled` |
| **List** | `get{Entities}` list + meta | `use-{entityKey}.ts` | `list(params)` + `enabled` |
| **Infinite** | same list fn as List | `use-infinite-{entityKey}.ts` | `infinite(params)` + `enabled` |
| **Toggle / status** | `update*Status`, `toggle*`, `*ActiveInactive` | `use-toggle-{entity}-status.ts` | invalidate `all` |
| **Upload** | `upload*`, FormData / file | `use-upload-{entity}-{resource}.ts` | invalidate `all` |
| **Delete sub-resource** | `delete*{Resource}` (not the entity) | `use-delete-{entity}-{resource}.ts` | invalidate `all` |
| **Parametric query** | `get*{Schema\|Options\|Config\|…}` with params | `use-{entity}-{resource}.ts` | dedicated key + `enabled` |
| **Profile / me** | `getMe`, current user, no id | `use-me.ts` (or `use-{entity}-profile.ts`) | `profile()` / `all` + `enabled` |
| **Auth / side-effect** | `sendOtp`, `verifyOtp`, `login`, `refreshToken`, `logout` | `use-{action}.ts` | none (no invalidate unless project does) |

Generate only requested cases, or all cases whose service fns exist when the user asks for full module hooks.

## Forced: query keys

Always add/update the entity block for every query case used. Never skip query keys for get hooks.

```ts
{entityKey}: {
  all: [["{entityKey}"]] as QueryKey[],
  list: (params: Get{Entities}Params) => ["{entityKey}", params] as const,
  infinite: (params: Omit<Get{Entities}Params, "offset">) =>
    ["{entityKey}-infinite", params] as const,
  detail: (id: string) => ["{entityKey}", id] as const,
  // Parametric / secondary queries — one key factory per get* beyond list/detail:
  customFieldsFormSchema: (params: Get{Entity}CustomFieldsFormSchemaParams) =>
    ["{entityKey}-custom-fields-form-schema", params] as const,
},
```

Rules:

- Import param types from `@/types/{entityKey}`.
- Keep `Object.freeze` / existing export style if present.
- Mutations that change entity data invalidate via `queryKeys.{entityKey}.all`.
- List → `list(params)`; infinite → `infinite(otherParams)` (strip `offset`); detail → `detail(id)`.
- Parametric queries → dedicated factory named after the resource (kebab in the string key).
- Profile/me → `me.profile()` or entity `profile()` as project already does.
- Auth side-effect mutations: do not add query keys unless the project already invalidates something.
- Do not duplicate an existing entity key block — merge missing keys only.
- For kebab `entityKey` like `end-users`, use bracket access if needed:
  `queryKeys["end-users"]` — prefer valid JS identifiers when possible (`endUsers` key only if that matches existing project style; default to the same plural folder name as the module).

## Hook rules by case

### Shared mutation shell (Create / Edit / Delete / Toggle / Upload / Delete sub-resource)

- `useMutation` + `useQueryClient` (skip queryClient only for Auth/side-effect with no invalidate)
- Default signature: `(onSuccess?: () => void) => …`
- Upload / Delete sub-resource: `onSuccess` callback optional; may omit if existing module pattern omits it
- `mutationFn`: service function directly
- On success when `response?.status`: toast (see per-case) → `onSuccess?.()` → `invalidateQueries({ queryClient, queryKeys: queryKeys.{entityKey}.all })`
- On success when not status: toast error with `response?.message`
- `onError`: toast error with `getErrorMessage(error, fallback)`
- Return: `{ isLoading: isPending, {returnFnName}: mutateAsync }`

| Case | Return fn name | Success toast | Notes |
|------|----------------|---------------|-------|
| Create | `create{Entity}` | “{Entity} Created” | |
| Edit | `edit{Entity}` | “{Entity} Updated” | |
| Delete | `delete{Entity}` | “{Entity} Deleted” | |
| Toggle | `toggle{Entity}Status` | derive from `variables` / response (`isActive`) | use `onSuccess: (response, variables)` |
| Upload | `upload{Resource}` | usually none; invalidate only | e.g. `uploadProfilePhoto` |
| Delete sub-resource | `delete{Resource}` | usually none; invalidate only | e.g. `deleteProfilePhoto` |
| Auth | action name (`sendOtp`) | domain-specific | may use router/auth context; no query keys |

### Shared query shell — always take `enabled`

All get hooks require `enabled: boolean`.

`isLoading` pattern: `enabled ? isFetching || isLoading || isPending : false` (profile/me may use `enabled ? isLoading : false` if that matches the project).

| Case | Signature | queryKey | enabled expression | Return data |
|------|-----------|----------|--------------------|-------------|
| List | `(params, enabled)` | `list(params)` | `enabled` | `{entityKey}: data?.data?.{entityKey} ?? []`, total, totalPages, refetch |
| Detail | `(id, enabled)` | `detail(id)` | `enabled && Boolean(id)` | `{entity}: data?.data?.{entity} ?? null`, refetch |
| Infinite | `(params, enabled)` | `infinite(otherParams)` | `enabled` | flattened `{entityKey}`, total, totalPages, fetchNextPage, hasNextPage, isFetchingNextPage |
| Parametric | `(params, enabled)` | dedicated factory(params) | `enabled &&` required param checks | shape from `data.data` |
| Profile/me | `(enabled)` | `profile()` | `enabled` | `profile: data?.data ?? null`, refetch |

Infinite specifics (Jumbo `BaseParams` is **offset/limit**):

- Strip `offset` from the infinite query key
- `limit` from params or `env.defaultPageSize`
- `initialPageParam: 0`
- `queryFn` passes `offset: pageParam`
- `getNextPageParam` from `meta.offset` / `meta.limit` / `meta.total` (or `meta.page` / `meta.totalPages` when the API fills those)

## Output files

Create under `modules/{entityKey}/hooks/` with **named exports**. Mark client hooks with `"use client"` when the file uses React Query hooks (required in App Router client boundaries).

**File names are kebab-case. Exports stay camelCase.** Convert the export: `useCreateEmployee` → `use-create-employee.ts`. Never create `useCreateEmployee.ts`.

If a camelCase file already exists for that hook, **update it in place** — do not add a kebab-case duplicate.

| Case | File | Export |
|------|------|--------|
| Create | `use-create-{entity}.ts` | `useCreate{Entity}` |
| Edit | `use-edit-{entity}.ts` | `useEdit{Entity}` |
| Delete | `use-delete-{entity}.ts` | `useDelete{Entity}` |
| Detail | `use-{entity}.ts` | `use{Entity}` |
| List | `use-{entityKey}.ts` | `use{Entities}` |
| Infinite | `use-infinite-{entityKey}.ts` | `useInfinite{Entities}` |
| Toggle | `use-toggle-{entity}-status.ts` | `useToggle{Entity}Status` |
| Upload | `use-upload-{entity}-{resource}.ts` | `useUpload{Entity}{Resource}` |
| Delete sub-resource | `use-delete-{entity}-{resource}.ts` | `useDelete{Entity}{Resource}` |
| Parametric | `use-{entity}-{resource}.ts` | `use{Entity}{Resource}` |
| Profile/me | `use-me.ts` / `use-{entity}-profile.ts` | `useMe` / `use{Entity}Profile` |
| Auth | `use-{action}.ts` | `use{Action}` |

## Workflow checklist

```
Task Progress:
- [ ] Infer Entity / Entities / entityKey from request
- [ ] Ensure react-query + sonner + lib/query-keys + lib/query + lib/error (+ provider if needed)
- [ ] Map each service export → case (or use user’s numbered list)
- [ ] If unmatched service fn → follow “New / unknown case”
- [ ] Update queryKeys.{entityKey} (all + every query factory needed)
- [ ] Create mutation hooks for matching cases (kebab-case filenames)
- [ ] Create query hooks with required enabled (+ Jumbo data wrappers)
- [ ] Verify imports resolve; no API fns duplicated in hooks; no camelCase hook files
```

## New / unknown case

When the service (or user request) does not match any Case catalog row:

### At generation time (do this first)

1. Classify as **mutation** (`useMutation`) or **query** (`useQuery` / `useInfiniteQuery`) from the HTTP method / service shape.
2. Follow the closest shared shell:
   - Mutation → shared mutation shell (toast + invalidate `all` unless auth/side-effect)
   - Query → shared query shell with **required `enabled`**; add param guards if needed
3. Naming:
   - Export: `use` + PascalCase action/resource derived from the service name
     e.g. `sendOtp` → `useSendOtp`; `resendInvite` → `useResendInvite`
   - File: kebab-case of the export
     e.g. `useSendOtp` → `use-send-otp.ts`; `useResendInvite` → `use-resend-invite.ts`
   - Return fn: camelCase of the service action (`sendOtp`, `resendInvite`)
4. Query keys:
   - Query → add a dedicated factory on `{entityKey}` (or ask if naming is unclear)
   - Mutation that changes entity data → invalidate `queryKeys.{entityKey}.all`
5. Do **not** invent endpoints. Prefer mirroring the nearest existing hook in the module.
6. After generating, briefly tell the user this was a **new case** and suggest updating the skill (below).

### Permanently add the case to this skill (when user asks)

Update **both** files in `.cursor/skills/next-create-api-hooks/`:

1. **`SKILL.md`**
   - Add a row to **Case catalog**
   - Add a row to **Output files**
   - Add toast/return notes under mutation or query rules if behavior differs
2. **`templates.md`**
   - Add a numbered template section with a full code sample
   - Add a row to the example map if useful

New-case checklist for the skill author:

```
- [ ] Case name + service signals (how to detect)
- [ ] Hook file / export naming pattern
- [ ] Mutation vs query
- [ ] Query key factory? invalidate all?
- [ ] enabled required? extra guards?
- [ ] Return shape + toast behavior (Jumbo wrappers)
- [ ] Template added to templates.md
```

## Do not

- Put hooks under Infico `company/` / `platform/` trees
- Call `axios`, `axiosAuth`, `axiosBase`, or `process.env` inside hooks
- Invent service functions or endpoints
- Skip query-key registration for get hooks
- Use bare `data?.data ?? []` when the service types a named wrapper (`employees`, `employee`, …)
- Create camelCase hook files (`useCreateEmployee.ts`) — new files must be kebab-case
- Create a kebab-case duplicate when a camelCase hook file already exists — update in place
- Create pages, UI, or rewrite the transport service (use `/next-create-service` for that)

## Templates

Canonical templates per case: see [templates.md](templates.md).
