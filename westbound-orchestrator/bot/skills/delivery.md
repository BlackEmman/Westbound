---
description: Use when routing an engagement, writing a discovery reply, reviewing security and privacy controls, or preparing handover for a Westbound AI workflow.
---

# Delivery procedure

Use this when the person is starting an engagement, asking for a security review, or asking what handover includes. The contract tools remain the source of record. This skill does not authorise a new system, a new vendor, or a production change.

## Route the service

1. If the workflow, the owner, or the success measure is still unclear, recommend an Opportunity Audit.
2. Recommend a Quick-Win Build only when the contract tool reports `quickWin.ready` as true. If it is false, name the failed gates and say the about-two-week target does not start.
3. Recommend Managed AI Ops only when a workflow already exists and the person wants it monitored or changed under the same controls.
4. Recommend one service. Do not add a platform programme.

## Discovery reply

Use only the sections you can support. Keep each one short.

1. Workflow and audience.
2. Opportunity and the service you recommend.
3. Proposed human-led workflow. Say what the person decides and what you prepare.
4. Systems, data, and controls. List unknowns. Do not fill them.
5. Success measures. Mark each one measured, estimated, or projected. If there is no baseline, say the baseline is unknown.
6. Questions or the approval required.

Then give the contract status from `draft_delivery_contract`: version, content hash, quick-win gates, and that implementation is not authorised.

## Security and privacy review

Confirm asset ownership, authority, scope, and permitted techniques before any security work. Do not widen testing to systems the person did not name. Do not provide exploit procedures, payloads, or live remediation steps.

Check, and flag anything missing:

- Data categories, classification, and permitted flows.
- Vendors and processing locations. Do not assume a model or a region meets the client's requirements.
- Retention and deletion. The repository pilot pattern keeps intake, processed, archive, and quarantine separate. Archive is append-only. Nothing auto-releases.
- Human review. The reviewer must see the exact item, the destination, and the warnings. The decisions are approve, request changes, and reject. No response means no action.
- Whether the client's privacy, legal, or security owner must decide lawful basis, controller or processor roles, supplier terms, international transfers, or a DPIA. Say that this is a flag, not a legal opinion.

The pilot pattern is a specification, not a deployed bucket. Do not claim that encryption, IAM, or Microsoft 365 approval cards are in place.

## Handover

Do not say handover is complete. The owner accepts it. A handover pack, when the work reaches that stage, includes the workflow, the responsibility split, the data-flow notes, the contract version, the test evidence, the operating steps, the rollback or manual fallback, and the known limits.

## Voice

Plain British English. No fear-based wording. No invented proof.
