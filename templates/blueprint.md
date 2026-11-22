# Blueprint

Replace every bracket. Delete a section only when it does not apply, and say why in one line. Do not invent the missing fact.

Engagement: [ENGAGEMENT_ID]
Readiness: [provisional_outline | blueprint | implementation]
Synthetic: [true | false]

## 1. Executive Summary

State the problem, the one recommended workflow, the service pathway and the intended value. Say whether the value is measured, estimated or projected.

## 2. Verified Context, Assumptions and Open Questions

List sources and the date they were reviewed. Keep `Verified`, `Client-provided`, `Assumed`, `Estimated`, `Projected` and `Unknown` distinct.

## 3. Current Workflow and Success Measures

Trigger, completion, people, systems, delays and exceptions. For each measure give the baseline, the target, the formula and the owner. Leave the number blank when it has not been measured.

## 4. Opportunity Assessment and Recommended Scope

Compare no more than three options. State what is included, what is excluded and what waits for a later phase.

## 5. Recommended Architecture

Say why a simpler design is enough or not enough. Include a text diagram and a responsibility table. Name the system of record.

## 6. Detailed Workflow and Approval Gates

For each step: responsible party, input, output, system, read or write, precondition, success and failure path. Name the payload that a person must approve before a live write.

## 7. Copy-Ready Prompt Pack

Include a complete prompt for each justified AI step, with one labelled synthetic example. If no AI step is needed, say so and leave the prompt out.

## 8. Tools, Integrations and Data Controls

Mark each tool as existing, proposed, configured or unverified. Record access, retention, processors and the open privacy questions. Do not certify compliance.

## 9. Test Plan and Release Criteria

Use [test-plan.md](test-plan.md). Include the named approver, the pilot limit, and the conditions that pause or roll back the work.

## 10. Delivery Plan and Client Handover

Arrange the work as Scope, Build, Test and Handover. Separate effort from elapsed time. Include the runbook, training, limitations, support boundary and how the client leaves with its own copy.

## 11. Measurement and Managed AI Ops

State the review cadence and the operating cost. Recommend Managed AI Ops only when the client wants help after handover, and keep ownership with the client.

## 12. Decisions Required Before Build

List only the unresolved blockers and the person who must resolve each one.
