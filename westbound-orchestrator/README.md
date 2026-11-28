# Westbound delivery orchestrator

Version 1.0.0. Practical AI automation, cybersecurity assistance, and secure engineering.

The agent prepares a delivery contract and records an explicit human decision. It does not send customer messages, publish, spend, delete records, change production, deploy, or remediate a live system.

The runtime model is `grok-4.7`. The requested label "Gemini Neon 4" is not a confirmed Agent SDK model id, so it is not selected. Playground and HTTP are on. Slack, Teams, GitHub, and Microsoft 365 approval cards are not connected. The repository security pattern (intake, processed, archive, quarantine) is a specification in `docs/source/`. It is not a deployed bucket.

Missing configuration stays unknown. Set `WESTBOUND_CLIENT_ID` and, when needed, `WESTBOUND_WORKSPACE_ID` to bind one deployment to one client. Unset, the store is shared and the result says `tenantBinding: "unbound"`.

## What a turn does

1. Draft a contract with `draft_delivery_contract`.
2. Read it back with `read_delivery_contract`.
3. Record approve, request changes, or reject with `record_approval` only after a person has said so, and only when their name matches `approvalAuthority` on that version.

A Quick-Win is not approved while any readiness gate fails. No response does not release anything.

## Test it locally

From this directory, with Node 22:

```bash
npx --yes "@grok/agent-sdk@0.7.3" validate --dir .
npx tsc --noEmit -p .
npx --yes "@grok/agent-sdk@0.7.3" dev .
```

The playground is at `http://127.0.0.1:3000/playground`.

A model turn needs a Cursor credential (`CURSOR_API_KEY`, then `CURSOR_API_KEY_FILE`, then `CURSOR_SERVICE_ACCOUNT_KEY`, then `npx --yes "@grok/agent-sdk@0.7.3" login`):

```bash
npx --yes "@grok/agent-sdk@0.7.3" run --dir . --message "Draft an Opportunity Audit for a shared inbox. Client id harbour-books, workspace enquiry-desk. Do not approve it."
npx --yes "@grok/agent-sdk@0.7.3" eval --dir .
```

## Deploy it

Do this from your own terminal so the alias token is not written into a transcript.

1. Commit the project and push the branch.
2. Run `npx --yes "@grok/agent-sdk@0.7.3" validate --dir .`, then `npx --yes "@grok/agent-sdk@0.7.3" deploy --dir . --dry-run`.
3. Run `npx --yes "@grok/agent-sdk@0.7.3" deploy --dir .`. Save the alias token in a password manager.
4. Run `npx --yes "@grok/agent-sdk@0.7.3" session create --slug westbound-orchestrator --message "Draft an Opportunity Audit. Do not approve it." --wait`.
5. Manage the agent at https://cursor.com/dashboard/deployed-agents.

Deployment does not by itself provision storage, Microsoft 365, or a client workspace. Bind `WESTBOUND_CLIENT_ID` before production use.
