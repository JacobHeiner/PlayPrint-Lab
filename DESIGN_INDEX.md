# Design index

The canonical machine-readable catalog is `src/lab/registry/design-registry.json`. Stable IDs are the preferred lookup keys for future workers. Approval is limited to the Lab.

## Tokens

- `lab.tokens.foundation`: schema and PlayPrint-matched defaults in `src/lab/tokens/baseline.ts`.
- `lab.tokens.css-variable-map`: canonical Lab CSS variable names in `src/lab/tokens/css-variables.ts`.
- `lab.tokens.application-preview`: application variable and scope bridge in `src/lab/adapters/application-preview.ts`; styles are active only while the Design Lab panel is open.
- Colors: `color.accent`, `color.background`, `color.surface`, `color.text`, `color.muted`, `color.border`.
- Typography: `type.family`, `type.size`, `type.weight`, `type.spacing`, `type.line`.
- Layout: `layout.spacing`, `layout.padding`, `layout.margin`, `layout.cardPadding`, `layout.cardSpacing`, `layout.cardMargin`, `layout.cardWidth`, `layout.radius`, `layout.columns`.
- Component sizing: `size.buttonScale`, `size.icon`, `size.artworkWidth`.
- Appearance effects: `effects.gradient`, `effects.shadow`, `effects.borderWidth`.
- Motion and accessibility: `motion.duration`, `motion.easing`, `motion.press`, `motion.bounce`, plus the temporary reduced-motion preview toggle.
- `theme.mode` selects dark or light fixture values. The production visual defaults remain the initial token state.

## Components and previews

- `lab.panel.design-lab`: `src/lab/core/design-lab.ts`. Dedicated Lab tab, persistent responsive panel, section tabs, controls, and experiment actions.
- `lab.preview.gallery`: fictional interactive sample components, each supporting scoped token overrides.
- `lab.application.live-preview`: applies global and component-scoped tokens to sandbox body, page and card surfaces, scaled feed typography, profile and navigation, buttons, icons, artwork, motion, and layout. It temporarily switches the inherited theme attribute while open and restores it on close.
- `lab.animation.preview-interactions`: configurable timing, easing, press, bounce, entrance, expansion, and reduced-motion previews.
- `lab.layout.responsive-panel`: side panel on wide layouts and bottom sheet on mobile.
- `lab.experiment.starter`: initial temporary experiment with duplicate, rename, approve, reset, compare, and export actions.
- `lab.settings.import-export`: `src/lab/core/design-settings.ts`. Versioned JSON for named token values and scoped component overrides; validates schema, supported values, and component scopes before applying. Contains no fictional data or Lab application code.
- Individual setting reset controls and confirmed Reset All restore token defaults from `src/lab/tokens/baseline.ts`. Reset does not persist across reload.
- Preview gallery: buttons, icons, game cards, segmented controls, review cards, profiles, bottom navigation, popups, dropdowns, notifications, comments, replies, and reactions. Components appear side by side for review.
- Comparison view: selected design against a fixed V6.11.10 baseline sample.

## Fixture data

- `lab.fixtures.samples`: `src/lab/fixtures/sample-data.ts`. All IDs use synthetic `user-*`, `game-*`, `review-*`, `comment-*`, and `activity-*` forms.

## Status and integration metadata

Each registry entry tracks Draft, Experimental, Approved, or Archived status, dependencies, source paths, production file mappings, production foundation, integration needs, limitations, and validation. Update the registry and this index when adding a reusable design.
