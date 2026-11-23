# 0002 — Motion AI Kit

Date: 23 November 2026.

## Decision

Install Motion AI Kit 14.2.0 into this project for Cursor, and keep it as an animation skill beside the architect desk.

## Why this scope

The request was to run `npx motion-ai` and integrate it with the existing build. The installer is interactive. It was answered as Project, and Cursor only. The free docs server and the Motion+ server were both written by version 14.2.0. Motion+ was not signed in.

## Consequences

- Animation work can use the local skill and, when a person connects it, the hosted docs server.
- Motion+ features are configured and unverified.
- The reviewer is limited to animation performance. It is not a second architect.
- Claude Code remains absent.

## Status

Accepted for this build. Sign-in to Motion+ is a separate decision.
