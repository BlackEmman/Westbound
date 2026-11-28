import { prompt } from "@grok/agent-sdk";
import { defineTool } from "@grok/agent-sdk/tools";
import { checkTenant, contractInputSchema, refusal, saveDraft } from "../lib/contract.js";

export default defineTool({
  description: prompt`
    Record one versioned delivery contract from facts the person supplied.
    Pass the engagement they asked for. Do not relabel a Quick-Win as an audit.
    Use "unknown" or omit a field when the fact is missing. Never invent a
    baseline, an owner, an approval authority, or a measured result.
    Do not put secrets in any field. A successful result is a draft. It does
    not authorise implementation, sending, spending, or production change.
  `,
  inputSchema: contractInputSchema,
  effect: "idempotent",
  dryRunResult: () => ({
    ok: false,
    status: "dry_run",
    implementationAuthorised: false,
    message: "Dry run. No contract was stored.",
  }),
  async execute(input, ctx) {
    const tenant = checkTenant(input.clientId, input.workspaceId);
    if (!tenant.ok) return tenant;
    try {
      const result = await saveDraft(
        ctx.host.kv,
        input,
        ctx.session.id,
        new Date().toISOString(),
      );
      if (!result.ok) return result;
      return { ...result, tenantBinding: tenant.tenantBinding };
    } catch {
      return refusal(
        "store_unavailable",
        "The contract store did not accept the draft. Nothing was confirmed as stored.",
      );
    }
  },
});
