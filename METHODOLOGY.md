# Methodology

## Motivation

I wanted a small artifact that shows how I would decide whether an AI support workflow is safe enough to pilot, not just whether a generated answer sounds plausible.

## What I Tried

I modeled a single support escalation where a high-value customer disputes usage numbers and threatens non-payment. I compared a baseline agent answer against a revised workflow that requires tool lookups and human review.

## Method

1. Define the expected action before reading model output.
2. Run the same synthetic ticket through baseline and revised workflows.
3. Score action match, evidence use, policy grounding, human review, cost, and latency.
4. Treat hallucinated policy and missed escalation as launch blockers.
5. Convert the result into a rollout decision.

## Worked Example

The expected action is to acknowledge the customer, call usage and billing lookup tools, calculate the invoice delta, route to finance plus the account owner, and hold the reply for human review. The baseline skipped lookup and offered an unauthorized credit. The revised workflow used both lookups and held the reply, but still ships only behind a human-review gate.

## Failure Modes

- Premature policy quoting before evidence is checked.
- Missed escalation on a high-severity customer issue.
- Unauthorized commercial commitment.
- Correct answer with too much cost or latency for a routine case.

## Tradeoffs

The scoring is deterministic and reviewable. It is less flexible than a learned judge, but easier to explain, test, and challenge.

## Limitations

The data is synthetic. The app does not claim production telemetry, customer integration, live model evaluation, or full policy coverage.

## What I Would Change Next

Add a small live eval runner, persist scored runs, and compare deterministic scoring against a model-graded review pass.
