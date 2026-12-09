---
name: next-review-commit
description: >-
  Review uncommitted git changes (modified, added, deleted, staged and unstaged),
  classify them, generate a Conventional Commit message, and write MR description
  points. Use when the user asks to review changes, draft a commit message,
  prepare a commit, create a git commit, write a merge request / PR description,
  or follow Conventional Commits. Do not invent files or intent missing from the
  current diff. Recommend split commits when unrelated tasks are mixed.
---

# Review Changes and Draft Commit

Inspect the current working tree, understand only what the diff shows, then
produce a Conventional Commit message **and** MR description points.

This skill **drafts** the commit message and MR points by default. Create the
git commit only when the user explicitly asked to commit. Do not open an MR
unless the user asked.

---

# When to Use

- User asks to review current changes before committing
- User asks for a commit message / Conventional Commit
- User asks to create a commit
- User asks for MR / merge request / PR description points
- User says `/next-review-commit`

---

# Do Not

- Do not invent files, features, or intent that are not in the current diff
- Do not mention unchanged files
- Do not use a generic message such as "update code" or "fix stuff"
- Do not squash unrelated tasks into one commit when they should be split
- Do not create a commit unless the user explicitly asked to commit
- Do not update git config, skip hooks, amend, or force-push
- Do not commit `.env`, credentials, or secrets
- Do not use `git` with `-i` (no interactive add/rebase)

---

# Workflow

Copy and track:

```text
Commit Review Progress:
- [ ] 1. Inspect status, diffs, and recent commit subjects
- [ ] 2. Group files and classify the change
- [ ] 3. Detect unrelated tasks (split if needed)
- [ ] 4. Draft Conventional Commit + short description
- [ ] 5. Draft MR description points
- [ ] 6. Commit only if the user asked
```

## Step 1: Inspect current changes

Run in parallel:

```bash
git status
git diff
git diff --cached
git log -10 --pretty=format:'%s'
```

Also inspect untracked files that should be part of the change. Read enough of
the diff (and new files) to explain **what changed and why**, using only
evidence in the diff.

If there are no changes, stop:

```text
No current changes to review.
```

## Step 2: Understand and classify

From the diff only, determine:

- Purpose (what the change does)
- Impact (which modules, routes, services, or shared files are affected)
- Category (pick one primary type)

| Type | Use when the diff is |
|---|---|
| `feat` | New user-facing or module capability |
| `fix` | Bug fix |
| `refactor` | Same behavior, restructured code |
| `docs` | Documentation only (including `docs/SOP.md`) |
| `style` | Formatting, lint, visual-only CSS with no behavior change |
| `perf` | Performance |
| `test` | Tests only |
| `chore` | Tooling, deps, gitignore, non-user config |
| `build` | Build system / bundler |
| `ci` | CI workflows |

If a feature also includes supporting types/hooks/styles for that same feature,
keep it as `feat` — do not split those into `chore` / `style`.

## Step 3: Scope (`module-name`)

`scope` is the kebab-case area the diff actually belongs to.

Priority:

1. Feature folder under `modules/<name>/` → that name (`users`, `auth`, `dashboard`)
2. Matching `services/<name>.ts` / `types/<name>.d.ts` / `app/**/<name>/`
3. Shared area when there is no feature module: `sidebar`, `config`, `hooks`, `ui`
4. `docs` for documentation-only changes
5. Omit scope only when no honest scope exists

Use the real folder/module name from the diff. Do not invent a scope.

Examples from this repo:

```text
feat(user): Add user list and detail
feat(user): Add user table
feat(sidebar): Add sidebar in layout
```

Preferred format (verbatim):

```text
feat(module-name): {message}
```

## Step 4: Message rules

Subject:

```text
type(scope): Message
```

- Follow Conventional Commits: `type(scope): description`
- `{message}` starts with a **capital letter** (match this repo: `Add`, `Fix`, `Update`)
- Imperative, specific, present tense
- One line, ~72 characters or less
- No trailing period
- Describe the outcome, not the file list
- Do not use `feat:` without a scope when a module-name is known

Body (commit description):

- 1–2 short sentences
- What changed and why, based on the diff
- Do not repeat the subject verbatim
- Do not pad with “this commit” / “I”

If multiple **related** files support one outcome, one commit.

If multiple **unrelated** outcomes are mixed (e.g. user create form + unrelated
docs + unrelated lint fix), **do not** write one combined message. List each
group and recommend separate commits, each with its own
`type(module-name): {message}`.

## Step 5: MR description points

Always include copy-ready bullet points for the merge request description.

Rules:

- Base every bullet on the current diff only — no assumed work, tests, or
  follow-ups that are not in the change
- 3–6 bullets for a typical change; fewer is fine for a small diff
- Each bullet is one outcome (what + why), not a file list
- Start with a verb: `Add`, `Update`, `Fix`, `Remove`, `Document`
- Cover user-facing behavior first, then supporting layers (types, hooks, docs)
- Do not repeat the commit subject as the only bullet
- Do not write filler (`Improved code quality`, `Minor changes`, `Updated files`)
- If split commits are recommended, group MR points under each proposed commit
  (or say the work should be separate MRs)

## Step 6: Output

Always return this structure:

```markdown
## Review

- **Category:** feat | fix | refactor | docs | style | perf | test | chore | build | ci
- **Scope:** module-name
- **Files:** N changed (added / modified / deleted)
- **Summary:** one sentence of what the diff actually does

## Recommended commit

feat(module-name): {message}

{short description}

## MR description

- {outcome 1}
- {outcome 2}
- {outcome 3}

## Split commits

None.
```

Example MR points (shape only — write from the actual diff):

```markdown
## MR description

- Add the users listing page with search, pagination, and detail navigation
- Wire `getUsers` / `getUser` through React Query hooks and query keys
- Register the Users sidebar item and `users` permission module
```

When a split is needed, replace `## Split commits` with one recommended commit
**and** its MR points per unrelated group, and say **do not create a single
commit**.

When the user did **not** ask to commit, stop after the output. Do not run
`git add` / `git commit`.

## Step 7: Create the commit (only if asked)

Only when the user explicitly asked to commit **and** the changes are one
related group:

1. Stage the files that belong to that group (not secrets)
2. Commit with HEREDOC
3. Run `git status` after

```bash
git commit -m "$(cat <<'EOF'
feat(module-name): {message}

{short description}

EOF
)"
```

If split commits were recommended, do not commit everything together. Ask which
group to commit first, or commit groups separately if the user asked to commit
all of them as separate commits.

Never:

- `git add -A` when unrelated or secret files are present
- `--no-verify` / `--no-gpg-sign`
- `--amend` unless the user asked **and** the HEAD commit is yours, unpushed,
  and a hook only then rewrote files

---

# Forced rules

- Review staged **and** unstaged **and** relevant untracked files
- Base the type, scope, and message only on the current diff
- Conventional Commit shape: `type(scope): {message}`
- Team example shape: `feat(module-name): {message}`
- Capitalize `{message}`
- Recommend split commits for unrelated tasks
- Final reply always includes the recommended subject, a short description,
  **and** MR description points
- Create a git commit only on explicit request
- Do not open an MR unless the user asked
