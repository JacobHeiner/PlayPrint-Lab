# Production integration guide

Exports are design handoff packages only. They do not modify PlayPrint production.

## Package contents

The Design Lab export creates a JSON package and Markdown handoff with token values, component configuration notes, animation settings, a CSS token snippet, dependencies, before and after descriptions, production file mappings, limitations, and validation requirements. Every export records its production foundation version and commit.

## Separate integration task

1. Retrieve the latest `JacobHeiner/PlayPrint` source and commit history. Read its current `AGENTS.md` and `PROJECT_INDEX.md`.
2. Confirm the package's foundation commit and compare it with current production. Treat all file mappings as suggestions, not copy instructions.
3. Review dependencies and adapt each design to current production modules and tokens. Preserve scoring, navigation, persistence, accessibility, themes, and existing behavior.
4. Implement only in the production repository when a separate task explicitly authorizes that work.
5. Run current production checks, responsive and theme review, and relevant regression tests.
6. Never apply an export automatically, and never copy fictional Lab data or service configuration into production.

An Approved experiment is approved for reuse in the Lab catalog only. Production requires independent authorization and review.
