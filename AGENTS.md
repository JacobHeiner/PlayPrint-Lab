# PlayPrint Lab repository rules

## Repository boundary

- The only repository authorized for modification, commits, and deployments is `JacobHeiner/PlayPrint-Lab` on `main`.
- `JacobHeiner/PlayPrint` is read-only. Never write to, commit to, or deploy it.
- Before each write operation, verify `git remote get-url origin` resolves to the exact Lab repository on `github.com` and `git branch --show-current` is `main`. Accept only recognized GitHub HTTPS, SSH, or SCP-style remotes for `JacobHeiner/PlayPrint-Lab`.
- In GitHub Actions, verify `GITHUB_REPOSITORY` is `JacobHeiner/PlayPrint-Lab` and `GITHUB_REF` is `refs/heads/main`; do not rely on `git branch --show-current` because Actions checks out a detached commit.
- Do not automatically transfer sandbox code into production. An export is a review package only. Production integration requires a separate task that retrieves and evaluates the latest production source.

## Foundation and behavior

- The initial visual and functional foundation is production PlayPrint V6.11.10 at `ccc724b684a3e930d509a39816d54deb9fe6c49f`.
- Preserve existing page layouts, navigation, scoring, review flows, animation, rankings, backlog, and theme behavior unless an explicit design experiment asks for a change.
- Keep new Lab code under `src/lab/`, `styles/lab/`, `assets/lab/`, and `design-library/` where practical. Keep modules focused.

## Isolation

- Use only fictional sample accounts, games, reviews, comments, reactions, follows, backlogs, tier lists, notifications, and activity.
- Application and experiment state lives in memory and resets on reload. Never add persistent user-data storage.
- Never add production Firebase, authentication, databases, feedback endpoints, API workers, or external write services.
- Keep a restrictive CSP and run `npm run check:safety` before build, commit, and deployment. A failed isolation check blocks release.
- No production deployment workflow, credentials, Firebase configuration, or production service endpoint belongs in this repository. The only permitted deployment workflow is `.github/workflows/lab-pages.yml`, restricted to Lab `main`.

## Design experiments and exports

- Preserve production baseline tokens as defaults. Use centralized tokens and scoped component overrides.
- Give every reusable design a stable registry ID, status, source paths, production mapping, dependency list, integration requirements, limitations, and validation notes.
- Supported statuses are Draft, Experimental, Approved, and Archived. Approval is sandbox-only and never means production approval.
- Exports may contain JSON settings and Markdown instructions. They must identify their production foundation and never apply themselves to production.

## Versioning and validation

- The sandbox version and release history are independent from production. Initial release is V0.1.0.
- For user-facing changes, update `src/ui/release-notes.ts`, then build so `app/` and `index.html` stay synchronized.
- Before release run `npm run check:safety`, `npm run typecheck`, `npm test`, and `npm run build`. Report the actual results and any browser checks that could not be performed.
- Confirm exact repository, branch, commit, and sandbox version before committing. Deploy only the Lab GitHub Pages site after all mandatory checks pass.
