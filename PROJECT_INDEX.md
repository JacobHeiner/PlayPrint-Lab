# PlayPrint Lab Project Index

## Release and foundation

- Current sandbox release: V0.4.4
- Production visual and functional foundation: V6.11.10 at commit `ccc724b684a3e930d509a39816d54deb9fe6c49f`
- Authorized modification, commit and deployment target: `JacobHeiner/PlayPrint-Lab` on `main`.
- Production repository `JacobHeiner/PlayPrint` is read-only. No Lab change transfers automatically into production.

## Documentation

- `AGENTS.md`: repository safety, isolation, development and release rules.
- `PROJECT_INDEX.md`: architecture and entry points.
- `DESIGN_SYSTEM.md`: design architecture, reset/import/export, expansion process, integration process and audit observations.
- `DESIGN_TOKEN_REFERENCE.md`: baseline values, control ranges, scopes and CSS variable map.
- `DESIGN_INDEX.md`: searchable component, token and experiment catalog.
- `CHANGELOG.md`: independent Lab release history.

## Entry points

| Path | Responsibility |
| --- | --- |
| `index.html` | Lab identity, CSP, styles and application entry |
| `src/main.ts` | Lab bootstrap, fictional initial account, volatile data adapters and Design Lab mount |
| `src/application.ts` | Inherited PlayPrint application startup |
| `src/ui/shell.ts` | Screen rendering, route navigation and session-only browser history |
| `src/domain/scoring.ts` | Inherited review scoring calculations |
| `src/lab/core/design-lab.ts` | Controls, gallery, experiments, comparison and design management UI |
| `src/lab/core/design-settings.ts` | Design-only settings JSON schema and validation |
| `src/lab/tokens/baseline.ts` | Typed token defaults matching the production foundation |
| `src/lab/tokens/css-variables.ts` | Shared design token to CSS variable mapping |
| `src/lab/adapters/application-preview.ts` | Temporary global and scoped live preview adapter |
| `src/lab/fixtures/sample-data.ts` | Fictional users, games, reviews, comments, reactions and activity |
| `src/lab/services/demo-state.ts` | In-memory simulation state |
| `src/lab/registry/design-registry.json` | Machine-readable design catalog and integration metadata |
| `scripts/check-safety.mjs` | Repository, branch, deployment, CSP and endpoint release gate |

## Directory guide

- `src/domain/`: inherited game, score, feed and review domain logic.
- `src/services/`: inherited service interfaces plus Lab runtime stubs. No production service is initialized.
- `src/state/`: navigation, review state and browser route history.
- `src/ui/`: inherited application screens and controls.
- `src/lab/adapters/`: isolated live preview adapters.
- `src/lab/core/`: Design Lab panel, experiment and settings management.
- `src/lab/fixtures/`: fictional sample data.
- `src/lab/registry/`: machine-readable catalog.
- `src/lab/services/`: memory-only demo state.
- `src/lab/tokens/`: baseline design tokens and CSS conversion.
- `src/lab/ui/`: simulated interactions.
- `styles/lab/`: Lab panel, preview and fictional content styles.
- `assets/lab/`: independent Lab icon and identity assets.
- `tests/isolation/`: repository and browser boundary checks.
- `tests/lab/`: Lab controls, registry, data and import/export checks.
- `tests/regression/`: inherited scoring and application behavior checks.
- `.github/workflows/lab-pages.yml`: sole deployment workflow for Lab `main`.

## Isolation and storage

The browser policy allows same-origin connections only. App data and settings use in-memory stores and reset on reload. Local storage access is disabled. `sessionStorage` stores browser navigation history only, not account, review, profile or design data. Production Firebase, authentication, databases, feedback endpoints and real user data are not initialized in the runtime.

Firebase is a pinned development dependency used for compile-time service types. Runtime imports do not initialize its SDK. The optional `scripts/rawg_refresh.py` game metadata utility is not in the Pages build or deployment workflow and runs only when explicitly invoked.

## Design system and integration

Read `DESIGN_SYSTEM.md` and `DESIGN_TOKEN_REFERENCE.md` before changing reusable design behavior. Use `src/lab/registry/design-registry.json` and `DESIGN_INDEX.md` to locate component IDs, dependencies and production mappings.

Any production integration requires a separate authorized task. That task must retrieve the latest production source and commit history, evaluate compatibility, apply only selected design values, preserve app behavior, and run production checks. Lab code, experiments and fictional data must never be transferred automatically.

## Development and release

```sh
npm ci
npm run check:safety
npm run typecheck
npm test
npm run build
```

Before every write, verify `git remote get-url origin` is the exact Lab GitHub remote and `git branch --show-current` is `main`. Before release, synchronize the package, lockfile, `src/ui/release-notes.ts`, `CHANGELOG.md`, `index.html` and generated `app/` output. Deploy only with the Lab Pages workflow.
