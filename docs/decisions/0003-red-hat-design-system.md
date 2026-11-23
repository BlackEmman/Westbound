# 0003 — Red Hat Design System

Date: 23 November 2026.

## Decision

Pin `RedHat-UX/red-hat-design-system` as a reference submodule and keep Westbound’s own brand on this desk.

## Why this scope

The request was to clone that repository, integrate it in git, and update the lead architect. The repository is Red Hat’s brand system, not a replacement for the engagement method. A shallow checkout of the current main commit avoids downloading the full history into this workspace.

## Consequences

- An engagement can adopt RHDS by name. Other screens keep the client’s existing system.
- The nested AI guidelines inform a Red Hat branded experience. They do not approve a live action.
- `@rhds/elements` is not installed as a dependency of this desk.

## Status

Accepted for this build. A client still has to choose RHDS before it is used on that client’s screen.
