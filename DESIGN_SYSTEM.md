# PlayPrint Lab Design System

## Purpose and foundation

PlayPrint Lab is an isolated design and interaction sandbox. Its default appearance is based on PlayPrint V6.11.10 at commit `ccc724b684a3e930d509a39816d54deb9fe6c49f`. Lab experiments are temporary and do not change production.

Design state lives in memory. Reloading restores the starter experiment and fictional application data. The Design Lab preview is enabled only while its panel is open, then the inherited application theme is restored.

## Architecture

| Responsibility | File |
| --- | --- |
| Token defaults and type shape | `src/lab/tokens/baseline.ts` |
| Token to CSS custom property mapping | `src/lab/tokens/css-variables.ts` |
| Design panel, controls, experiments, previews, resets | `src/lab/core/design-lab.ts` |
| Settings JSON schema, export and import validation | `src/lab/core/design-settings.ts` |
| Live application and component scope adapter | `src/lab/adapters/application-preview.ts` |
| Application preview CSS | `styles/lab/application-preview.css` |
| Design Lab panel and gallery CSS | `styles/lab/design-lab.css` |
| Fictional profiles, games, comments and reviews | `src/lab/fixtures/sample-data.ts` |
| Machine-readable catalog | `src/lab/registry/design-registry.json` |

The application preview maps shared tokens to inherited PlayPrint screen selectors. The gallery uses small fictional component samples so designs can be compared side by side. These samples are previews, not duplicates of the application route components.

## Supported design scopes

Controls can apply to all previews or one of these component scopes:

- Buttons and icons
- Game card
- Segmented control
- Review card
- Profile element
- Navigation bar
- Dialog and dropdown
- Comments and replies
- Notification and activity

Supported live application areas include the feed and review cards, profile, navigation, game cards, segmented controls, dialogs, comments, activity and notifications. The exact selectors are maintained in `src/lab/adapters/application-preview.ts` and `styles/lab/application-preview.css`.

## Experiments and design management

Experiments can be created, duplicated, renamed, compared, reset or marked Approved. Approval is only a Lab status. It does not authorize production changes.

Each individual token has a reset control. Reset All asks for confirmation, clears component overrides, restores token defaults, and returns the reduced-motion preview to the operating-system preference. Both reset paths affect only in-memory Lab state.

Settings JSON uses format `playprint-lab-design-settings`, configuration version `1`. It contains named token values, component overrides and the production foundation version and commit. Import validates the format, version, scopes, value types, enumerated options and control ranges before applying. A different foundation is shown as a compatibility notice. Invalid input leaves the current design unchanged. The design settings export excludes app source and fictional data. The separate experiment integration package remains a review package and never writes to production.

Reduced-motion preview behavior follows the system preference on initial load and reset. It is a Lab accessibility preview toggle and is not included in token settings JSON.

## Safety boundaries

- Modify, commit and deploy only `JacobHeiner/PlayPrint-Lab` on `main`.
- Keep `JacobHeiner/PlayPrint` read-only. Production integration requires a separate authorized task that fetches and evaluates its latest source.
- Use fictional sample data. Application state is temporary.
- The browser CSP permits same-origin requests only. Production Firebase, authentication, databases, feedback endpoints and production user data are not initialized in the Lab runtime.
- `sessionStorage` is used by browser navigation history only. App preferences and sample mutations do not persist there. Local storage is disabled by `src/lab/core/session-store.ts`.
- The optional `scripts/rawg_refresh.py` utility is not included in the Pages artifact or deployment workflow. If run manually, it retrieves selected public game metadata from RAWG using `RAWG_API_KEY`; it does not access user accounts or production services.

## Expanding the Lab

1. Read `AGENTS.md`, then confirm the exact Lab remote and `main` branch before every write.
2. Add reusable defaults to `src/lab/tokens/baseline.ts`. Keep original production values as defaults.
3. Add or update controls in `src/lab/core/design-lab.ts`, mapping in `src/lab/tokens/css-variables.ts`, and application selectors only where they are supported.
4. If a setting is exportable, add its descriptive name and validation rules to `src/lab/core/design-settings.ts`.
5. Add focused tests in `tests/lab/` or `tests/regression/`, and update `DESIGN_TOKEN_REFERENCE.md`, this guide, `PROJECT_INDEX.md` and the registry.
6. Run `npm run check:safety`, `npm run typecheck`, `npm test` and `npm run build` before release.

## Production integration process

1. Start a separate explicitly authorized production development task.
2. Read the production `AGENTS.md`, `PROJECT_INDEX.md`, latest commit history and current source. Do not rely on the Lab's older foundation alone.
3. Select only the approved settings needed. Do not copy Lab adapters, fixtures, application code or package files.
4. Map those values to current production tokens and components, preserving scoring, navigation, review flows, persistence and accessibility behavior.
5. Validate the production change independently, document its source Lab configuration and production base commit, then review it before any production commit or deployment.

## Phase 5 visual audit notes

The desktop browser audit found the inherited feed and Design Lab usable at the captured desktop width. The Lab panel is intentionally scrollable; its gradient control displays a long CSS value beside the selector, which makes that row visually dense. Sample feed game-cover wells can show clipped title placeholders instead of full artwork. Existing review score badges use their inherited score colors, while the main accent is teal. No redesign was applied.

The Lab stylesheet contains later override rules for `.lab-panel` and `.lab-preview-component` in the same file. They currently produce the expected panel and preview behavior, but should be consolidated during a dedicated CSS cleanup. Mobile and tablet breakpoints were reviewed in source; viewport-emulated device screenshots were unavailable in this audit.
