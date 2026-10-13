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
- Keep reusable visualization components and data in dedicated dashboard modules, with the home route composing both analytical sections and global filters.
- Define dashboard styling and chart colors through semantic global CSS tokens so visualizations and controls share one design system.
