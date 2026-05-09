---
name: "OPSX: Verify"
description: Validate change artifacts and check readiness before apply
category: Workflow
tags: [workflow, validation]
---

Verify that a change is complete and ready for implementation.

**Input**: Optionally specify a change name. If omitted, infer from context or list available changes.

---

**Steps**

1. **Select the change**

   If a name is provided, use it. Otherwise run:
   ```bash
   openspec list --json
   ```
   If multiple changes exist, use **AskUserQuestion** to let the user pick one.

2. **Run OpenSpec validation**

   ```bash
   openspec validate "<name>" --strict
   ```

   Report any validation errors clearly to the user.

3. **Check artifact status**

   ```bash
   openspec status --change "<name>"
   ```

   For each artifact in `applyRequires`, confirm it has `status: done`.

4. **Read and review each artifact**

   For every artifact file that exists under `openspec/changes/<name>/`:

   - `proposal.md` — Does it clearly describe WHAT and WHY? Is the scope well-defined?
   - `design.md` — Does the architecture match the stack in `CLAUDE.md`? Are endpoints consistent with `SPEC.md`?
   - `tasks.md` — Are the tasks ordered logically? Are they specific and actionable?

5. **Cross-check against SPEC.md**

   Read `SPEC.md` and verify:
   - Endpoint names in the artifacts match the ones defined in SPEC.md § 5
   - Data structures are consistent with SPEC.md § 4
   - The chatbot system prompt approach matches SPEC.md § 6

6. **Report results**

   Output a verification summary with three sections:

   **Passed checks** — list what is correct and ready

   **Warnings** — minor issues that won't block apply but should be noted

   **Blockers** — issues that must be fixed before running `/opsx:apply`

   If there are no blockers, end with:
   > "All checks passed. Ready to run `/opsx:apply`."

   If there are blockers, end with:
   > "Fix the blockers above before running `/opsx:apply`."
