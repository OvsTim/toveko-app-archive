# Design: Human-Style Comments and Rules

## Context

AI-generated or AI-heavy code often exhibits recognizable patterns in comments and documentation: formal instructional tone, exhaustive JSDoc on trivial functions, phrases like "Note:" or "Important:", comments that restate the code, and uniformly structured blocks. The goal is to keep the codebase feeling human-written and maintainable. We do not change existing code; we capture rules so that **future** development (and AI-assisted edits) avoids these patterns and uses a more natural, terse, why-focused style.

## Goals / Non-Goals

**Goals:**

- Define clearly which comment and documentation patterns to avoid (AI-signaling).
- Define preferred style: terse, why-focused, comment only when non-obvious.
- Add these as persistent project rules (AGENTS.md or .cursor/rules) so they apply to all future work.

**Non-Goals:**

- Modifying or removing any existing comments or code.
- Adding lint rules or automated enforcement (can be considered later).
- Changing variable/function naming or code structure.

## Decisions

### 1. Single source of truth: OpenSpec spec

The authoritative definition of "what to avoid" and "what to prefer" lives in the OpenSpec spec: `openspec/changes/human-style-comments-and-rules/specs/human-style-comments-and-rules/spec.md`. Project rules will reference this change and may inline a short summary so that both humans and AI see the rules without opening the spec every time.

### 2. Where to add project rules

Add a new subsection under AGENTS.md (e.g. "Human-style comments and documentation") that either inlines the rules or points to the OpenSpec change. Optionally add or update a .cursor/rules file that repeats or references the same rules so Cursor/AI follows them during edits. Prefer AGENTS.md as the primary place so the rules are visible in the repo and in the workspace rules.

### 3. Scope of "comments and documentation"

- **In scope:** Inline comments, block comments, JSDoc/TSDoc on functions and types, README/spec prose written in the repo.
- **Out of scope:** Commit messages, PR descriptions, external docs unless we explicitly add a note later.

### 4. No automated enforcement in this change

We do not introduce ESLint/Prettier rules or custom plugins to enforce comment style. Rules are documentation-only. Automated checks can be a follow-up if desired.

## Risks / Trade-offs

- **Subjectivity:** "Human-style" is somewhat subjective; the spec uses concrete examples (avoid "Note:", avoid restating the code) to keep it actionable.
- **Over-constraint:** We aim for minimal, clear rules so they don’t stifle useful comments.

## Migration Plan

1. Write the OpenSpec spec (requirements and scenarios).
2. Add a "Human-style comments and documentation" subsection to AGENTS.md (and optionally .cursor/rules) that summarizes or references the spec.
3. No code or comment changes; no migration of existing files.

## Open Questions

- None. If we later want lint rules (e.g. warn on "Note:" in comments), that can be a separate change.
