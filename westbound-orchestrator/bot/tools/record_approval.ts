import { prompt } from "@grok/agent-sdk";
import { defineTool } from "@grok/agent-sdk/tools";
import {
  approvalInputSchema,
  checkTenant,
  decideApproval,
  refusal,
} from "../lib/contract.js";

export default defineTool({
  description: prompt`
    Record a human decision on one stored contract version.
    Call this only after the person has said approve, request changes, or
    reject in this conversation. Copy their words into approvalStatement
    and their name into approverName. Never use your own name. Never decide
    for them. Silence is not a decision. The tool refuses a mismatched
    version, an unknown approval authority, a self-approval, and a Quick-Win
    that has failed its gates. Approval does not authorise sending, spending,
    deletion, production change, deploy, or live remediation.
  `,
  inputSchema: approvalInputSchema,
  effect: "idempotent",
  dryRunResult: () => ({
    ok: false,
    status: "dry_run",
    implementationAuthorised: false,
    message: "Dry run. No decision was recorded.",
  }),
  async execute(input, ctx) {
    const tenant = checkTenant(input.clientId, input.workspaceId);
    if (!tenant.ok) return tenant;
    try {
      const result = await decideApproval(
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
        "The contract store did not accept the decision. Nothing was confirmed as recorded.",
      );
    }
  },
});
