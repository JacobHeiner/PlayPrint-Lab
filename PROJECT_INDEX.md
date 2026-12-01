# PlayPrint Lab project index

## Release and foundation

- Current sandbox release: V0.1.0
- Production visual and functional foundation: V6.11.10, commit `ccc724b684a3e930d509a39816d54deb9fe6c49f`
- Lab is a distinct application with its own icon, manifest, release history, temporary fictional data, and Design Lab panel.
- `JacobHeiner/PlayPrint` is read-only. All Lab changes stay in `JacobHeiner/PlayPrint-Lab` on `main`.

## Entry points

- `index.html`: document identity, application CSP, CSS and module entry.
- `src/main.ts`: memory-only sandbox bootstrap; does not initialize production authentication or account sync.
- `src/application.ts`: inherited PlayPrint screen and interaction setup.
- `src/ui/shell.ts`: inherited route rendering and navigation.
- `src/domain/scoring.ts`: inherited game review scoring implementation.
- `src/lab/core/design-lab.ts`: panel, live controls, preview gallery, experiment management, comparison, and export.
- `src/lab/tokens/baseline.ts`: centralized baseline and configurable design tokens.
- `src/lab/fixtures/sample-data.ts`: fictional users, games, reviews, comments, activities, and tier lists.
- `src/lab/registry/design-registry.json`: machine-readable design catalog.

## Directory guide

- `src/domain/`: inherited score, game, feed, and review domain logic.
- `src/services/`: inherited service interfaces and Lab-only simulated behavior. No live service is initialized.
- `src/state/`: route, review, and session state.
- `src/ui/`: inherited user-facing PlayPrint screens and controls.
- `src/lab/core/`: sandbox boot and experiment session logic.
- `src/lab/tokens/`: baseline design values and token types.
- `src/lab/controls/`, `components/`, `animations/`, `layouts/`, `previews/`, `experiments/`, `adapters/`, `exports/`: extension points for focused Lab modules.
- `src/lab/fixtures/`: fictional demo data only.
- `styles/lab/` and `assets/lab/`: Lab-specific styling and identity.
- `design-library/`: durable catalog of reusable foundations, components, animations, layouts, experiments, approvals, and archived work.
- `docs/`: architecture and integration notes.
- `tests/isolation/`, `tests/lab/`, `tests/regression/`: sandbox safety, controls, exports, and inherited behavior checks.
- `.github/workflows/lab-pages.yml`: isolated Pages workflow for the Lab `main` branch only.
- `scripts/check-safety.mjs`: release gate for repository identity, version, service endpoints, workflow, and CSP.

## Runtime and data boundaries

- `src/main.ts` uses a volatile preference adapter and disables localStorage writes. Session storage remains available for browser navigation and is cleared by the browser session.
- Fixture mutations and experiment definitions exist only in JavaScript memory. Reloading restores starter data.
- The pinned Firebase package is used only for TypeScript service type declarations and is not imported by runtime entry points. Browser policy allows only same-origin connections and assets. Remote images, scripts, frames, forms, fonts, and writes are blocked.
- The sample catalog is fictional. External game search and feedback submission are disabled.

## Development

```sh
npm ci
npm run check:safety
npm run typecheck
npm test
npm run build
python3 -m http.server 8000
```

Open `http://localhost:8000/`. Verify mobile and desktop widths, dark and light preview themes, reduced motion, controls, comparison, and package exports. Check `AGENTS.md` before writing or releasing.
