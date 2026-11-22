# Engagements

An engagement file records one workflow. It is an input to the lead architect, not a completed blueprint.

This repository is public. Do not commit real client names, personal data, credentials or unpublished commercial detail. Keep live engagements in a private store and validate them locally:

```bash
node tools/validate-engagement.mjs path/to/engagement.json
```

`example-synthetic/` is a labelled fictional clinic. It is not a Westbound client and it is not evidence.

## Required marker

Use the exact string `Unknown` when a fact has not been supplied. Do not leave a field blank and do not guess.

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | The file is valid. Readiness may still be a provisional outline or a blueprint. |
| 1 | The file is malformed, uses an unknown evidence label, or repeats an engagement identifier. |
| 2 | Implementation was requested, but it is not authorised or the blueprint is not ready. |

Exit code 2 is a stop, not a failure of the validator. Stay in blueprint mode.
