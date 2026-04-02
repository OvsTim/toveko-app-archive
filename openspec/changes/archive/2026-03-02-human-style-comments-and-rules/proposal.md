# Proposal: Human-Style Comments and Rules (Hide AI-Generated Identifiers)

## Why

Code and comments produced or heavily edited by AI often share recognizable patterns: overly formal phrasing, exhaustive documentation of trivial logic, instructional tone, and boilerplate that makes the codebase feel synthetic. We want the project to feel maintainable and human-written. Existing code stays as is; we introduce **rules and a spec** so future development (and any AI assistance) produces comments and style that do not signal "AI-generated."

## What Changes

- **Define what to avoid:** Document comment patterns and stylistic choices that commonly identify AI-generated content (e.g. "Note:", "Important:", restating the code, uniform JSDoc on every function, bullet lists in comments).
- **Define what to prefer:** Terse, why-focused comments; comments only where non-obvious; no mandatory comment templates.
- **Add project rules:** Persist these guidelines in project documentation (e.g. AGENTS.md or .cursor/rules) so they apply to future development and to AI-assisted edits.
- **No refactors:** No changes to existing source code or existing comments; this change is specification and rules only.

**Non-goals for this change:** Rewriting or removing existing comments in the codebase; enforcing the style via automated lint rules (optional later); changing naming conventions or code structure.

## Capabilities

### New Capabilities

- **human-style-comments-and-rules**: A written spec that defines (1) comment patterns to avoid because they identify AI-generated style, (2) comment and documentation practices to use in future development, and (3) rules that are added to project docs so all future work (human and AI-assisted) follows them. No modification of existing code.

### Modified Capabilities

- **Project rules (AGENTS.md or .cursor/rules):** Extended with a subsection that references or inlines the human-style comment and documentation rules, so that future development and code review can enforce a natural, non-AI-signaling style.

## Impact

- **Code:** None. Existing code and comments remain unchanged.
- **Documentation:** New OpenSpec change with proposal, design, spec, and tasks; project rules (AGENTS.md or .cursor/rules) gain a "Human-style comments and documentation" (or similar) section.
- **Process:** Future commits and AI-assisted edits should follow the new rules when adding or changing comments and docs.
