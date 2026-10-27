<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Application structure
- Keep this dashboard mockup browser-only with typed illustrative datasets; live clinical data and operational referral transactions are outside the mockup scope.
- Keep reusable visualizations, referral datasets, and typed RBKP indicator rules in dedicated dashboard modules; the home route composes Overview and existing referral analytics with shared filters to avoid mixing system-level and facility-level metrics.
- Define dashboard styling and chart colors through semantic global CSS tokens so visualizations and controls share one design system.
- Keep RBKP indicator-card presentation variants isolated in the dashboard card module; retain prior variants when adding an experiment so users can compare or restore designs without changing indicator rules.
- Referral-type filters affect only the five patient-service RBKP indicators; keep the four system indicators invariant and derive category output analytics from the same indicator rules to prevent conflicting figures.
- Keep illustrative referral volume factors, facility output adjustments and CSV encoding in the dedicated referral analytics module so all analytics tabs and downloads share the same filter context.
- Typography and radius tokens (`--font-*`, `--lh-*`, `--radius-card`, `--tooltip`) live in src/styles.css; the hidden /design-system route documents real tokens and is linked only from the footer, never the main tabs.
- Keep calendar period calculations in a pure dashboard module and stage picker changes until Apply; this keeps date ranges consistent and Cancel non-mutating.
