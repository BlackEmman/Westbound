# Architecture

## Recommendation

The first workflow is this desk: intake, a deterministic readiness check, one architect prompt, and a human decision. That is a Quick-Win for Westbound’s own delivery method. It is not a client build and it does not authorise client work.

A process note alone would not keep evidence, approvals and tests in one place. A multi-agent system would add roles this desk does not need. unslop improves a screen after one exists. Motion animates that screen when movement explains something. The Red Hat Design System is available when an engagement adopts that brand. None of these discovers a business workflow.

## System of record

The engagement JSON file is the record of what was supplied. The source register is the record of public claims. The model is neither.

## Diagram

```text
Trigger
  An engagement file is created
    →
Validator
  Schema, evidence labels, duplicate identifier, approval flag
    →
Branch
  Provisional outline    Blueprint    Stop: implementation not authorised
    →
Architect prompt
  One role. Allowed sources only. No hidden reasoning.
    →
Human approver
  Named in the engagement file
    →
Record
  Blueprint or decision, with evidence labels
    →
Screen craft, only if a screen exists
  Client brand, or the pinned Red Hat Design System when the engagement adopts it
  Then the unslop skill, credited, after the content is true
    →
Animation, only if something must move
  Motion skill. Motion+ stays unsigned until a person signs in.
```

## Components

| Component | Kind | Responsibility | May write | Owner |
| --- | --- | --- | --- | --- |
| Engagement file | Record | Facts, unknowns, pathway, approval flag | Nothing by itself | Workflow operator |
| Validator | Deterministic program | Accept, stop or ask | A readiness report on standard output | Westbound operator |
| Lead architect prompt | One bounded AI step | Blueprint or provisional outline | A document for review | Named approver accepts it |
| unslop skill | Pinned design skill | Interface craft on an existing screen | No business claim and no production change | Person who asked for the screen |
| Red Hat Design System | Pinned reference checkout | Elements and foundations for a Red Hat branded screen | No change to the pinned repository | Person who adopted RHDS for that engagement |
| Motion skill | Installed animation skill | Motion and CSS animation on that screen | No business claim and no production change | Person who asked for the animation |
| Approver | Person | Consequential decisions | The only authority for a live action | Named in the engagement |

## Operating steps

| Step | Responsible | Input | Output | System | Failure |
| --- | --- | --- | --- | --- | --- |
| 1. Intake | Operator | Known facts | `engagement.json` using `Unknown` where needed | Local file | Reject blank fields |
| 2. Validate | Validator | That file | Readiness JSON and exit code | Local Node | Exit 1 malformed. Exit 2 unauthorised implementation |
| 3. Questions | Architect | Validator questions, maximum five | Provisional outline | None | Stop. Do not invent a full blueprint |
| 4. Blueprint | Architect | Ready file and allowed sources | `templates/blueprint.md` completed | Local file | Any unsupported claim is removed or labelled |
| 5. Approval | Named approver | Blueprint and, later, any exact payload | Written decision | The client’s own channel | No approval, no live action |
| 6. Screen, if any | Designer skill plus a person | An existing screen whose words are already true | A design pass | The client’s system, or the pinned RHDS checkout when adopted | unslop does not run while claims are unverified. RHDS is not applied to a client who has not adopted it |
| 7. Animate, if needed | Motion skill plus a person | A screen whose content is already accepted | An animation pass | Local skill, and `https://mcp.motion.dev` when connected | Stop if the server is absent. Do not invent a Motion+ grade |

## Limits

- Retries of the validator are safe. It has no side effects.
- There is no agent-to-agent loop.
- There is no spending limit inside the validator because it calls no model. A later model call needs the client’s own budget, recorded in the engagement, before it is used.
- Manual fallback: complete `templates/blueprint.md` by hand from the engagement file.
- Rollback of this repository is a git revert. Rollback of a client action must be written in that engagement before the action is approved.
- Duplicate engagement identifiers fail validation so a repeated file cannot be treated as a second engagement.
- The desk surface is a local React view. Its Micro Slats field is decorative. It does not validate an engagement or approve a live action.

## Later, not in this build

- A private store for real engagement files.
- A decision on the Ireland/EU brief versus the UK, USA and Australia website.
- Connecting this desk to the public website.
- Any client Quick-Win. Each one starts with its own engagement file.
