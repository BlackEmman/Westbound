# 0004 — Micro Slats on the desk

Date: 23 November 2026.

## Decision

Render the architect desk as a local React view and place Micro Slats behind it, tuned to the public Westbound colours.

## Why this scope

The request was to integrate the JavaScript and CSS variant and design the desk interface with it. The component needs React and `ogl`. The validator stays a dependency-free Node script.

The supplied source matches the public registry item `MicroSlats-JS-CSS`. The component file is copied unchanged. The desk passes Westbound colours and a slower swell through props.

## Consequences

- `npm run desk` serves the view. Opening the HTML file on its own does not start React.
- The field is atmosphere. A person still approves every live action.
- The MIT plus Commons Clause notice stays beside the component. This repository uses it as part of the desk.

## Status

Accepted for this build.
