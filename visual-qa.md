# Visual QA

Surface: startup deployment eval workbench.

## Viewports Tested

- Desktop: 1440x1050.
- Mobile: 390x900.

## Screenshots

- Local evidence was refreshed on 2026-06-07 after the simplified page rebuild.
- `qa/visual-check.mjs` can regenerate repo-local screenshots after `npm run build` and `npm run preview`.

## Interaction Checks

- The public page exposes one primary action: `View repository`.
- The worked example shows expected action, baseline output, revised output, score, rollout decision, and failure modes.

## Accessibility Checks

- Main content is inside a `main` landmark.
- Sections use semantic headings, lists, and definition lists.
- The repository link is keyboard focusable and named with visible text.

## Regressions

- No horizontal overflow was found in the replacement screenshot checker.
- No broken image assets are used.
- The page displays the 2026-06-07 update date and synthetic-data caveat.

## Remaining Risk

- Live GitHub Pages screenshots must be refreshed after publishing.
