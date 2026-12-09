---
name: next-adapt-reference-component
description: >-
  Adapt a UI component pasted or shared from another project into jumbo-main:
  rewrite colors to theme tokens from app/globals.css, create the component
  with props typed as interface IProps, and place it in the correct folder.
  Use when the user pastes/shares a reference component from another project,
  asks to port/adapt/convert an external component, or says "use this as
  reference" / "create this component from [other project]".
---

# Adapt Reference Component

When the user gives a component from another project as reference, create a
jumbo-main component from it: apply project theme colors, use `interface IProps`
for props, and place the file in the correct location.

Follow `.cursor/rules/next-component-conventions.mdc` for file naming and props.

## When to Use

- User pastes or attaches a component from another project
- User says "use this as reference", "port this", "adapt this", or "create this
  from [other project]"
- User asks to rebuild an external component with Jumbo branding

## Workflow

Copy and track:

```
Reference Component Progress:
- [ ] 1. Decide placement (state the path)
- [ ] 2. Inventory reuse (do not duplicate)
- [ ] 3. Create file with IProps
- [ ] 4. Apply theme colors from globals.css
- [ ] 5. Match Jumbo conventions + self-check
```

### 1. Decide placement — always tell the user where

Before writing files, choose the path and **state it explicitly** to the user.

```
Need this UI in 2+ features?
  YES → components/common/<name>.tsx
  NO  → modules/<feature>/components/<name>.tsx
        feature: plural kebab-case (orders, employees, end-users, auth, …)
```

| Situation | Path |
|---|---|
| Shared across modules | `components/common/<name>.tsx` |
| Feature-only (one module) | `modules/<feature>/components/<name>.tsx` |
| shadcn / primitive control | `components/ui/<name>.tsx` (prefer existing primitives) |
| Unclear | Ask: common vs module — do not guess |

Hard rules:

- Root folder is `modules/` (plural) — never `company/` / `platform/` scope folders
- File name: kebab-case (`status-badge.tsx`)
- Export name: PascalCase (`StatusBadge`)
- Prefer **default export** function components (Jumbo convention)
- Do not put feature business UI in `components/ui` (ui = primitives only)
- `components/common/` is **flat** — no Infico category folders (`layout/`, `form/`, `data-display/`)
- Do **not** create Storybook stories unless the user asks (this project has no Storybook workflow)
- Keep `app/**/page.tsx` thin — do not dump adapted UI into the route file

### 2. Inventory reuse

Before creating anything, search for an existing equivalent under:

- `components/common/`
- `components/ui/`
- `modules/<feature>/components/`

Reuse or extend if one already fits. Do not duplicate.

### 3. Create with `IProps` — mandatory

Props type **must** be named `IProps`. No `XxxProps`, no `type Props`.

```tsx
interface IProps {
  title: string;
  description?: string;
  onAction?: () => void;
}

export default function StatusBadge({ title, description, onAction }: IProps) {
  return (
    // ...
  );
}
```

Incorrect:

```tsx
interface StatusBadgeProps { ... }
type Props = { ... }
```

Convert reference-project prop names to Jumbo style (camelCase; booleans
`is` / `has` / `can` / `should`; handlers `handle*` only inside the component).

Strip foreign-project APIs, themes, and imports. Wire Jumbo primitives
(`Button`, `Input`, Lucide icons already used nearby) when equivalents exist.
Import shared utils from `@/lib/utils` (`cn`).

### 4. Apply theme colors — mandatory

Do **not** keep hex/rgb/hsl/oklch or arbitrary Tailwind colors from the reference.

1. Read `app/globals.css`
2. Map roles to theme tokens defined there (Tailwind color names from `@theme`):

   | Role | Prefer |
   |---|---|
   | Brand primary / CTAs | `brand-primary`, `brand-primary-hover`, `brand-primary-light` |
   | Brand secondary / dark surfaces | `brand-secondary`, `brand-secondary-light` |
   | Brand accent / highlight | `brand-accent`, `brand-accent-light` |
   | Surfaces / text / borders | `background`, `foreground`, `muted`, `muted-foreground`, `border`, `card`, `destructive` |

3. Prefer token classes (`bg-brand-primary`, `text-foreground`, `border-border`) over hardcoded values.
4. Do **not** use bare `primary` / `secondary` / `accent` for brand color — those are reserved for shadcn UI primitives. Use the `brand-*` tokens for product branding.

For module and common components alike: replace the foreign palette with project tokens — no leftover colors from the other project.

### 5. Match Jumbo conventions

Also apply:

- Component naming + `IProps`: `.cursor/rules/next-component-conventions.mdc`
- Module layout: `.cursor/skills/next-create-module/SKILL.md` (`modules/<feature>/components/`)
- Interactive elements: `cursor-pointer` (or `cursor-not-allowed` when disabled)

Adapt structure and behavior; do not copy foreign folder layout, CSS modules,
or design-system package imports.

## Output expectations

In the reply, always include:

1. **Placement** — full path chosen (and why: common vs module)
2. **Component** — created/updated file(s)
3. **Colors** — confirmation that foreign colors were replaced with globals tokens

## Self-check

- [ ] Placement path stated and correct (`components/common/` or `modules/<feature>/components/`)
- [ ] Props interface is named exactly `IProps`
- [ ] No foreign hardcoded colors remain
- [ ] Theme tokens come from `app/globals.css` (`brand-primary`, `brand-secondary`, `brand-accent`, surfaces)
- [ ] File is kebab-case; export is PascalCase (prefer default export)
- [ ] Interactive elements have `cursor-pointer` / disabled `cursor-not-allowed`
- [ ] No Storybook story unless user asked
- [ ] No duplicate of an existing Jumbo component
