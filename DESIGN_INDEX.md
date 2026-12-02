# Design index

The canonical machine-readable catalog is `src/lab/registry/design-registry.json`. Stable IDs are the preferred lookup keys for future workers. Approval is limited to the Lab.

## Tokens

- `lab.tokens.foundation`: `src/lab/tokens/baseline.ts`, styled by `styles/lab/design-lab.css`.
- Colors: `color.accent` (production baseline `#00DCC3`), `color.background`, `color.surface`, `color.text`, `color.muted`, `color.border`.
- Typography: `type.family`, `type.size`, `type.weight`, `type.spacing`, `type.line`.
- Layout: `layout.spacing`, `layout.padding`, `layout.cardWidth`, `layout.radius`, `layout.columns`.
- Appearance effects: `effects.gradient`, `effects.shadow`, `effects.borderWidth`.
- Motion: `motion.duration`, `motion.easing`, `motion.press`, `motion.bounce`.

## Components and previews

- `lab.panel.design-lab`: `src/lab/core/design-lab.ts`. Dedicated Lab tab, persistent responsive panel, section tabs, controls, and experiment actions.
- `lab.preview.gallery`: fictional interactive sample components, each supporting scoped token overrides.
- `lab.animation.preview-interactions`: configurable timing, easing, press, bounce, entrance, expansion, and reduced-motion previews.
- `lab.layout.responsive-panel`: side panel on wide layouts and bottom sheet on mobile.
- `lab.experiment.starter`: initial temporary experiment with duplicate, rename, approve, reset, compare, and export actions.
- Preview gallery: buttons, icons, game cards, segmented controls, review cards, profiles, bottom navigation, popups, dropdowns, notifications, comments, replies, and reactions. Components appear side by side for review.
- Comparison view: selected design against a fixed V6.11.10 baseline sample.

## Fixture data

- `lab.fixtures.samples`: `src/lab/fixtures/sample-data.ts`. All IDs use synthetic `user-*`, `game-*`, `review-*`, `comment-*`, and `activity-*` forms.

## Status and integration metadata

Each registry entry tracks Draft, Experimental, Approved, or Archived status, dependencies, source paths, production file mappings, production foundation, integration needs, limitations, and validation. Update the registry and this index when adding a reusable design.
