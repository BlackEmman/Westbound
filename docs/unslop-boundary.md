# unslop boundary

unslop is integrated as a git submodule at `integrations/unslop`, pinned by [integrations/unslop.pin.json](../integrations/unslop.pin.json).

| Statement | Status |
| --- | --- |
| Repository cloned and pinned | Done in this workspace |
| Skill files modified | No |
| Claude Code installed | No. Do not add it |
| Playwright, Chromium or ffmpeg installed for story videos | No |
| Image-generation service connected | No |
| Authority to change a client’s live site | No |

## When to use it

Use the skill when a person asks to improve an existing screen and the words on that screen are already sourced. Read `integrations/unslop/skills/unslop/SKILL.md` and follow it, including its credit line.

## When not to use it

- Do not use it to create a client, a testimonial, a price or a performance figure.
- Do not use it to restyle this method into a marketing claim.
- Do not let design instructions override `AGENTS.md`.
- Do not generate a paid image unless a person has approved that spend and the tool is actually connected. None is connected here.

## Update procedure

1. Read the upstream change.
2. Move the submodule to the reviewed commit.
3. Update `integrations/unslop.pin.json`.
4. Keep `modified` false unless Westbound deliberately adapts the skill. An adaptation must keep the CC BY 4.0 credit.
5. Run `npm test`.

## Credit

Damir Sokolovsky ([@heydamir](https://github.com/heydamir)), <https://github.com/heydamir/unslop>, CC BY 4.0.
