---
name: next-create-module
description: Scaffold a new App Router page and module with empty plural-named service and type files, then optionally register the route in sidebar nav and permissions. Use when creating a new page or module, adding a route under app/(protected) or app/(auth), or scaffolding modules/, services/, or types/ for a feature. Do not use for UI, API integration, hooks, helpers, or components.
---

# Create Page / Module Skill

## Purpose

Use this skill only when creating a new page or module and its related files.

This skill is responsible for:

* Creating the App Router page under `app/(protected)/` or `app/(auth)/`.
* Creating the feature module under `modules/` (plural).
* Creating module-related folders and an empty `helpers/validation-schemas.ts`.
* Creating the service file.
* Creating the type declaration file.
* Asking whether to register the route in navigation / permissions, and where.
* Registering sidebar items only in `modules/dashboard/components/nav-items.tsx` when confirmed — and module keys only in `lib/permission.ts` when confirmed.
* Adding minimal content only to:

  * `page.tsx`
  * Module `index.tsx` (protected features) or the named auth screen file

Do not implement UI, business logic, API integration, hooks, helpers, or components.

---

## Project conventions (jumbo-main)

Follow the Jumbo admin frontend layout (same family as jumbo-authorized-admin):

```text
app/
├── (auth)/          # public auth routes
└── (protected)/     # authenticated app routes
modules/             # feature modules (plural folder name)
services/
types/
contexts/
providers/
components/          # shared UI (ui/, common/) — do not put feature UI here
hooks/               # shared hooks
lib/
```

* Feature folders are **plural**, lowercase kebab-case (`orders`, `end-users`, `payment-terms`).
* There are **no** `company/` or `platform/` scope folders.
* Import alias is `@/*` → project root (e.g. `@/modules/orders`).
* Initial skeleton comes from `.cursor/skills/next-setup-project/SKILL.md`.

---

## Workflow Order

Follow this order. Do not skip ahead.

1. Inspect existing structure.
2. Identify module name.
3. Ask navigation / permission questions and wait for answers.
4. Determine page location (`(protected)` vs `(auth)`).
5. Determine module location.
6. Create App Router page.
7. Create module structure and entry file.
8. Create service file.
9. Create type declaration file.
10. Register navigation / permissions only if the user said yes.

Ask navigation questions **before** creating files. Do not scaffold first and ask later.

---

## Step 1: Inspect Existing Structure

Before creating any file or folder, inspect:

```text
app/(protected)/
app/(auth)/
modules/
services/
types/
modules/dashboard/components/nav-items.tsx
lib/permission.ts
```

Determine:

* Where similar pages and modules live.
* Existing route and naming conventions.
* Whether nav (`nav-items.tsx`) and permissions (`lib/permission.ts`) already exist.

Do not invent a new architecture. Match existing Jumbo patterns in this repo.

---

## Step 2: Identify Module Name

Route folders, module folders, service files, and type declaration files must all use **plural** kebab-case naming.

Examples:

```text
Product → products
Order → orders
Employee → employees
End User → end-users
Payment Term → payment-terms
```

### Correct

```text
types/employees.d.ts
services/employees.ts
modules/employees/
app/(protected)/employees/
```

### Incorrect

```text
types/employee.d.ts
services/employee.ts
modules/employee/
module/employees/
app/company/employees/
```

Before creating anything, check whether the same or a similar module already exists. Do not create duplicates.

---

## Step 3: Ask Navigation Questions

Before creating any files, ask and wait for answers.

### Question 1 — Route group

> Should this live under `(protected)` or `(auth)`?

Default to `(protected)` for app features. Use `(auth)` only for login / OTP / password flows.

### Question 2 — Navigation

> Do you want to register this route in the sidebar?

* **Yes** — add to `modules/dashboard/components/nav-items.tsx`
* **No** — page/module only

### Question 3 — Details (only if Yes)

> Any label, href, Lucide icon, or `module` permission key overrides?

Confirm:

* `label`, `href` (e.g. `/employees`), Lucide `icon`
* `module` key matching `ModuleKey` from `lib/permission.ts`
* Whether to add a new entry to `MODULES` / `MODULE_PERMISSIONS` in `lib/permission.ts`

Do not assume nav or permission placement. If the user answers No, skip those files entirely.

If `nav-items.tsx` or `lib/permission.ts` does not exist yet and the user wants registration, ask whether to create only the missing entry files’ parent module/path as needed for registration — do not scaffold unrelated dashboard UI.

---

## Step 4: Determine Page Location

Inspect `app/(protected)/` and `app/(auth)/`.

Typical layout:

```text
app/
├── (auth)/
│   ├── send-otp/
│   └── verify-otp/
└── (protected)/
    ├── page.tsx          # dashboard
    ├── orders/
    ├── employees/
    └── settings/
```

Create the page under the route group the user chose.

Do not:

* Create a new route group.
* Put feature routes outside `(protected)` / `(auth)`.
* Hardcode Infico-style `app/company/` or `app/platform/` paths.

---

## Step 5: Determine Module Location

Feature modules live flat under `modules/`:

```text
modules/
├── auth/
├── dashboard/
├── orders/
├── employees/
└── settings/
```

`app/` route structure must not blindly dictate extra nesting under `modules/`. Always inspect existing modules first.

---

## Step 6: Create App Router Page

Create `page.tsx` that only imports and renders the module entry.

Protected feature example:

```tsx
import Employees from "@/modules/employees";

export default function EmployeesPage() {
  return <Employees />;
}
```

Auth screen example:

```tsx
import SendOtp from "@/modules/auth/SendOtp";

export default function SendOtpPage() {
  return <SendOtp />;
}
```

### Page rules

* PascalCase component name ending with `Page`.
* Use `@/` import alias.
* Only render the module entry — no UI, hooks, API calls, or business logic.
* Do not wrap the page in `Suspense`.
* Do not pass a skeleton as a page fallback.
* Do not create a feature-level `loading.tsx`. Protected pages use `app/(protected)/loading.tsx`. Auth pages use `app/(auth)/loading.tsx`.
* If that group `loading.tsx` is missing, create it from `.cursor/skills/next-setup-project/templates.md` instead of adding `Suspense` to the page.

---

## Step 7: Create Module Structure

Required layout for a protected feature module:

```text
modules/{module-name}/
├── components/
├── hooks/
├── helpers/
│   └── validation-schemas.ts
└── index.tsx
```

Example:

```text
modules/employees/
├── components/
├── hooks/
├── helpers/
│   └── validation-schemas.ts
└── index.tsx
```

* Keep `components/` and `hooks/` empty (no placeholder files).
* Leave `helpers/validation-schemas.ts` empty (no schemas, exports, or comments).
* Do **not** create a top-level `helper.ts` — use `helpers/validation-schemas.ts`.

**Hook placement:** hooks for a feature live under `modules/<feature>/hooks/`. Never create a bare `modules/hooks/` folder for feature hooks. Shared hooks go in root `hooks/` only when they are truly cross-feature (out of scope for this skill).

For `(auth)` screens, match existing auth patterns (named files like `SendOtp.tsx` under `modules/auth/`) instead of forcing `index.tsx` when the route is a single auth step.

---

## Step 8: Create Main Module File

For protected features, create `index.tsx` with a minimal default export:

```tsx
export default function Employees() {
  return <div>Employees</div>;
}
```

### Module rules

* PascalCase default export.
* Minimal placeholder only.
* No UI polish, hooks, API calls, helpers, or business logic.

---

## Step 9: Create Service File

Create `services/{plural-name}.ts` and leave it empty.

### Correct

```text
services/orders.ts
services/employees.ts
services/payment-terms.ts
```

Do not add API functions, axios calls, endpoints, placeholders, or comments.

---

## Step 10: Create Type Declaration File

Create `types/{plural-name}.d.ts` and leave it empty. Always plural.

### Correct

```text
types/orders.d.ts
types/employees.d.ts
types/end-users.d.ts
```

### Incorrect

```text
types/order.d.ts
types/employee.d.ts
```

Do not add interfaces, types, placeholders, or comments.

---

## Step 11: Register Navigation / Permissions (Only If Confirmed)

### Sidebar (Question 2 = Yes)

1. Inspect `modules/dashboard/components/nav-items.tsx`.
2. Add one `NavItem`: `href`, `label`, Lucide `icon`, `module`.
3. Follow existing `navItems` array patterns.

Example:

```ts
{
  href: "/employees",
  label: "Employees",
  icon: UserStar,
  module: MODULES.EMPLOYEES,
},
```

### Permissions (when user confirmed a new module key)

1. Inspect `lib/permission.ts`.
2. Add the key to `MODULES`.
3. Add a `MODULE_PERMISSIONS` entry only with keys/labels the user confirmed — do not invent a full permission matrix.

If the user answered No, do not modify nav or permission files.

---

## Final Structure Example

```text
app/(protected)/employees/page.tsx

modules/employees/
├── components/
├── hooks/
├── helpers/
│   └── validation-schemas.ts
└── index.tsx

services/employees.ts
types/employees.d.ts

modules/dashboard/components/nav-items.tsx   # only if nav confirmed
lib/permission.ts                      # only if permission key confirmed
```

---

## Structure Detection Priority

1. Check whether the requested module already exists.
2. Check the same or similar module.
3. Check related feature pages under `app/(protected)/` or `app/(auth)/`.
4. Check related feature modules under `modules/`.
5. Prefer flat `modules/{feature}/` + matching route group — never Infico company/platform scopes.

---

## Important Rules

1. This skill is only for creating pages, modules, and module-related files.
2. Always inspect the existing structure first.
3. Ask route-group and navigation questions before creating files; wait for answers.
4. Use plural root folder `modules/`.
5. Use plural kebab-case for route folders, module folders, service files, and type files.
6. Never create singular type files such as `employee.d.ts`.
7. Check for existing or similar modules before creating files.
8. Add content only to `page.tsx` and the module entry file, plus nav/permission files only when confirmed.
9. Keep `services/*.ts`, `types/*.d.ts`, and `helpers/validation-schemas.ts` empty.
10. Keep `components/` and `hooks/` folders empty — no placeholder files.
11. Do not implement UI, APIs, hooks, helpers, or business logic.
12. Do not modify unrelated files except confirmed nav/permission targets.
13. Do not install packages or refactor existing code.
14. Required protected-module layout: `components/`, `hooks/`, `helpers/validation-schemas.ts`, `index.tsx`.
15. Pages render the module only. Loading UI is the group `Loading` component in `loading.tsx`, not a `Suspense` fallback.
