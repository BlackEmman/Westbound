# Motion boundary

`npx motion-ai@14.2.0` was run in this project on 23 November 2026. The scope was this repository, and the only agent selected was Cursor. Claude Code was not selected and is not installed.

The published installer, version 14.2.0, wrote:

| Path | What it is |
| --- | --- |
| `.cursor/skills/motion/` | Motion skill. MIT. Left unmodified. |
| `.cursor/rules/motion.mdc` | Cursor rule that applies when a file animates. |
| `.cursor/agents/motion-reviewer.md` | Reviewer for animation performance across more than one file. |
| `.cursor/mcp.json` | Hosted servers `motion` and `motion-plus`. No key is stored. |

## What is available

| Server | Address | Status in this workspace |
| --- | --- | --- |
| `motion` | `https://mcp.motion.dev` | Configured. Best practices in the skill work without it. A live docs search has not been run from this desk. |
| `motion-plus` | `https://mcp.motion.dev/plus` | Configured by the installer. Not signed in. Audits, example source and the transition editor stay unavailable until a person signs in from Cursor’s MCP settings. |

The pin is [integrations/motion-ai.pin.json](../integrations/motion-ai.pin.json).

## When to use it

Use the Motion skill when a person asks to animate an existing screen, generate a CSS spring, or check animation performance. Read `.cursor/skills/motion/SKILL.md` and follow it, including its rule against importing `framer-motion`.

Use `motion-reviewer` only for an animation audit that covers more than one file. It grades motion. It does not grade a business workflow.

## When not to use it

- Do not use it to invent a client, a price, a saving or a compliance claim.
- Do not let a Motion instruction override `AGENTS.md` or the engagement validator.
- Do not install the `motion-plus` package, or spend money on Motion+, unless the person who owns the project agrees.
- Do not treat a refused Motion+ read as permission to reconstruct paid source or to invent a performance grade.
- Do not send client records or secrets to either server.

## Upgrade

Run `npx motion-ai@latest` from this repository, in a terminal, and choose Project and Cursor. Then update the pin, keep `modified` false unless the skill is deliberately adapted, and run `npm test`. An adaptation must keep the MIT credit.
