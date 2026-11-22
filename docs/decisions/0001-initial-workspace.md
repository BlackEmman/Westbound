# 0001 — Initial workspace

Date: 22 November 2026.

## Decision

Build the lead architect desk in the public `BlackEmman/Westbound` repository and pin `heydamir/unslop` as an unmodified submodule.

## Why this scope

The request was to clone that repository, integrate it in git, and create the architect workspace. The Westbound repository was empty apart from a one-line readme and already carried the company line. The public website was left unchanged.

## Consequences

- Real engagements must not be committed here.
- Public claims still follow the website.
- The Ireland and EU brief remains an open conflict, recorded in `docs/jurisdiction.md`.
- `gemini-4-neon` was requested and was not verified as the model that wrote this desk. The run metadata reported `grok-4.7`.
- Claude Code is not required to use the pinned skill.

## Status

Accepted for this build. Revisit the repository’s visibility before any client record is stored.
