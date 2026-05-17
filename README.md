# Startup AI Deployment Eval Workbench

React/TypeScript case study for deciding whether a support-agent workflow is ready for a controlled pilot.

Live page: https://laurencebremner.github.io/startup-ai-deployment-eval-workbench/

## What It Shows

- One synthetic enterprise-support escalation.
- Expected action, model output, score, failure mode, and rollout decision.
- Deterministic scoring for action match, evidence use, policy risk, and human-review routing.
- A clear review-gated rollout recommendation rather than a generic dashboard.

## Method

The method is documented in [`METHODOLOGY.md`](METHODOLOGY.md). In short: define the expected workflow action first, run baseline and revised outputs, score launch blockers, and convert the result into a rollout gate.

## Run Locally

```bash
npm install
npm test
npm run build
npm run preview
```

## Key Files

- `src/App.tsx`: public case-study surface.
- `src/styles.css`: responsive visual system.
- `src/eval/scoring.ts`: deterministic scoring logic.
- `src/eval/scoring.test.ts`: scoring tests.
- `src/data/`: synthetic cases and model runs.
- `METHODOLOGY.md`: rationale, method, worked example, failure modes, and next steps.

## Boundary

All tickets, accounts, metrics, and workflow details are synthetic. The project does not use confidential data, production telemetry, live customer integrations, or private policy material.
