# Westbound architect workspace

Practical AI automation. Built for ownership.

This is the operating desk for Westbound AI Ireland’s lead systems architect. It turns a business or security workflow into a scoped, testable blueprint that a client can understand and run. It does not send client communications, change production systems, or invent results.

The public website remains the source for public company claims: [westboundaiireland.com](https://westboundaiireland.com).

## Start here

Run the desk, then read [AGENTS.md](AGENTS.md) before an agent edits this repository.

```bash
git clone --recurse-submodules https://github.com/BlackEmman/Westbound.git
cd Westbound
npm install
npm test
npm run desk
node tools/validate-engagement.mjs engagements/example-synthetic/engagement.json
```

`npm run desk` serves the desk at `http://127.0.0.1:5173`. Node.js 20 or newer is enough for the validator. The desk view also needs the packages in `package.json`. Motion AI Kit is already copied into `.cursor`. Re-run it from a terminal with `npx motion-ai@14.2.0` if you want to upgrade that copy. The command is interactive.

## What belongs here

| Path | Purpose |
| --- | --- |
| `engagements/` | Intake files. Real client work stays out of this public repository. |
| `tools/validate-engagement.mjs` | Deterministic readiness check. A prompt cannot override it. |
| `prompts/lead-architect.md` | Copy-ready prompt for the one architect role. |
| `templates/` | Blueprint and test-plan shells. |
| `docs/` | Method, evidence, controls and the skill boundaries. |
| `integrations/unslop` | Pinned design skill. Not a runtime and not Claude Code. |
| `integrations/red-hat-design-system` | Pinned Red Hat Design System. Not Westbound’s brand. |
| `.cursor/skills/motion/` | Motion AI Kit 14.2.0, for animation only. |
| `workspace/` | Local desk. React view, no accounts and no remote calls. |

## Service pathways

Use one pathway for the first workflow.

- **Opportunity Audit** when the problem, systems or data are not yet clear enough to build.
- **Quick-Win Build** when one workflow, its approvals and its success measure are agreed.
- **Managed AI Ops** only after a solution has been handed over and the client still wants help running it.

The smallest reliable design comes first: a process change, then rules, then one bounded AI step, then a single controlled agent. A second agent needs a separate responsibility that the first design cannot cover.

## Approval boundary

Blueprint is the default. Implementation requires `implementation_authorised: true` in the engagement file and a person who accepts the exact action. The validator returns exit code 2 when implementation is requested without that authority. Exit code 2 means stop.

## Evidence

Label claims `Verified`, `Client-provided`, `Assumed`, `Estimated`, `Projected` or `Unknown`. A `Verified` claim needs a URL, a `client record:` reference or a `document:` reference. The synthetic clinic in `engagements/example-synthetic/` is not a client and not evidence.

## Licence and credit

Westbound’s own workspace files are its operating material. The unslop skill is included unchanged as a git submodule under [CC BY 4.0](integrations/unslop/LICENSE). Credit Damir Sokolovsky ([@heydamir](https://github.com/heydamir)) and [heydamir/unslop](https://github.com/heydamir/unslop). Motion AI Kit is included under the MIT licence. Credit Matt Perry and [motion.dev](https://motion.dev). The Red Hat Design System is included unchanged under the MIT licence. Copyright 2022 Red Hat, Inc. Micro Slats is included as part of this desk under the MIT plus Commons Clause licence. Copyright 2026 David Haz. See [ATTRIBUTION.md](ATTRIBUTION.md).
