## Purpose

Define and formalize requirements for `human-style-comments-and-rules` behavior in the mobile application.

## Requirements

Purpose: Comment and documentation style that avoids AI-signaling patterns and prefers terse, why-focused content.


### Requirement: Avoid AI-signaling comment patterns

When adding or editing comments (inline, block, or JSDoc/TSDoc), SHALL NOT use patterns that commonly identify AI-generated text. These include: instructional labels, restating the code, exhaustive documentation of obvious behavior, and uniformly formal phrasing.

#### Scenario: No instructional labels in comments

- **WHEN** writing a comment
- **THEN** SHALL NOT use lead-ins such as "Note:", "Important:", "Please note that", "It is recommended that", "Best practice:", "Remember to", "Make sure to", "Ensure that", "Be sure to"

#### Scenario: No comments that restate the code

- **WHEN** the code is self-explanatory (e.g. `setLoading(true)` or `const name = user.name`)
- **THEN** SHALL NOT add a comment that merely repeats it (e.g. "Set loading to true", "Get the user's name")

#### Scenario: No mandatory exhaustive JSDoc for trivial code

- **WHEN** a function or export is trivial (e.g. a simple getter, a one-line wrapper, or a well-named callback)
- **THEN** SHALL NOT add full JSDoc with @param, @returns, and a long description unless the function is public API or non-obvious; brief one-line or no comment is acceptable

#### Scenario: No bullet or numbered lists in comments for simple points

- **WHEN** documenting a single idea or a short list that could be one sentence
- **THEN** SHALL NOT use multi-line bullet or numbered lists in code comments; prefer a short sentence or two

#### Scenario: No overly formal or hedging phrasing

- **WHEN** writing comments or doc blocks
- **THEN** SHALL NOT use phrases like "This function is responsible for...", "This component allows users to...", "It should be noted that...", "In order to...", "This will..." when a terse alternative exists

### Requirement: Prefer human-style comments

Comments SHALL be terse, purposeful, and focused on "why" or non-obvious behavior. Comment density may vary by file; not every block needs a comment.

#### Scenario: Comment explains why, not what

- **WHEN** adding a comment that explains non-obvious behavior
- **THEN** the comment SHALL focus on reason, constraint, or gotcha (e.g. "Backend returns ms; we show seconds", "Guard: list can be undefined from cache") rather than restating the next line

#### Scenario: Omit comments when code is clear

- **WHEN** the code and naming make the intent clear
- **THEN** SHALL NOT add a comment solely to satisfy a "comment everything" rule; no comment is preferred over redundant commentary

#### Scenario: JSDoc only where it adds value

- **WHEN** writing JSDoc/TSDoc for a function or type
- **THEN** SHALL add it for public APIs, non-obvious contracts, or complex parameters; for internal or obvious functions, a single short line or no JSDoc is acceptable

### Requirement: Rules documented in project documentation

The human-style comment and documentation rules SHALL be recorded in the project's agent/rule documentation (e.g. AGENTS.md or .cursor/rules) so that future development and AI-assisted edits follow them. The rules SHALL reference or summarize the avoid/prefer lists above.

#### Scenario: Rules are visible in AGENTS.md

- **WHEN** a developer or reviewer opens AGENTS.md (or the primary project rules file)
- **THEN** there SHALL be a section (e.g. "Human-style comments and documentation") that states: avoid AI-signaling patterns (instructional labels, restating code, exhaustive trivial JSDoc, bullet lists in comments, overly formal phrasing); prefer terse, why-focused comments and omit comments when code is clear

#### Scenario: Rules reference OpenSpec change

- **WHEN** the project rules mention human-style comments
- **THEN** they SHALL reference this change (e.g. `openspec/changes/human-style-comments-and-rules/`) for the full spec so that the full requirement and scenario list is available

### Requirement: No change to existing code or comments

This change SHALL NOT require modifying or removing any existing source code or existing comments. Only new rules and spec are added; existing files remain as they are.

#### Scenario: Implementation is documentation-only

- **WHEN** this change is implemented
- **THEN** the only deliverables SHALL be: OpenSpec artifacts (proposal, design, spec, tasks) and updates to project rules (AGENTS.md or .cursor/rules); no edits to source files under src/ or tovecoApp/ for the purpose of rewriting comments
