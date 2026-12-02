# PlayPrint Lab changelog

## V0.4.6

- Prevented automatic welcome and introductory modal tips from blocking navigation on fresh Lab launches. Release notes remain available from the version button.

## V0.4.5

- Prevented the automatically shown modal welcome dialog from blocking navigation on fresh Lab launches. Release notes remain available from the version button.

## V0.4.4

- Added design system, token reference and architecture documentation, including isolation and production integration procedures.
- Recorded visual audit findings without redesigning the established appearance.
- Made Reset All restore the reduced-motion preview preference as well as token values and component overrides.

## V0.4.3

- Added a confirmed reset-all action that restores the original PlayPrint appearance, alongside individual setting resets.
- Added copyable versioned design settings JSON and validated import that applies settings to live previews without exporting app code or fictional data.
- Preserved the separate experiment integration package export.

## V0.4.2

- Connected global typography tokens to inherited feed author, review, timestamp, and reaction text while preserving their relative hierarchy.

## V0.4.1

- Applied light and dark preview themes to inherited PlayPrint surface variables, restoring the application theme when the Lab closes.
- Extended typography controls to real sandbox feed cards.

## V0.4.0

- Centralized design values for color, typography, layout, component sizing, appearance effects, and motion.
- Connected global and component-scoped Lab controls to real sandbox screens and gallery previews.
- Added light and dark live previews while preserving the normal application appearance outside the open Design Lab.

## V0.3.3

- Restored the complete dependency lockfile so clean GitHub Actions installs can run.

## V0.3.2

- Corrected the changelog file so the GitHub Pages documentation build can read it as UTF-8.

## V0.3.1

- Kept the Lab navigation tab highlighted and expanded when application screens rerender.

## V0.3.0

- Added a dedicated Design Lab tab to the sandbox navigation.
- Expanded the side-by-side gallery with a fictional game card, popup, comments, and reactions.
- Kept the Design Lab panel mounted while navigating between application screens.

## V0.2.1

- Corrected sample comment and reply author names and avatars.

## V0.2.0

- Added memory-only fictional feed activity, profiles, comments, reactions, follows, notifications, and achievements.
- Seeded the existing review, backlog, favorites, tier list, activity, and appearance flows with fictional data.
- Added a placeholder achievement artwork asset. All simulated application changes reset on reload.

## V0.1.0

- Established the isolated Lab app using production PlayPrint V6.11.10 as its foundation.
- Added fictional temporary sample data, an independent application identity, and the first Design Lab panel.
- Added baseline design tokens, previews, experiments, comparison, and JSON plus Markdown export.
