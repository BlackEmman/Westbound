import { prompt } from "@grok/agent-sdk";
import { defineTool } from "@grok/agent-sdk/tools";
import {
  checkTenant,
  loadContract,
  NOT_AUTHORISED,
  readInputSchema,
  refusal,
} from "../lib/contract.js";

export default defineTool({
  description: prompt`
    Read the stored delivery contract for one client and workspace.
    Use only the ids the person gave you for this engagement.
    Do not guess another client's ids. The result is the record.
    Do not reconstruct a contract from memory.
  `,
  inputSchema: readInputSchema,
  effect: "read",
  async execute(input, ctx) {
    const tenant = checkTenant(input.clientId, input.workspaceId);
    if (!tenant.ok) return tenant;
    try {
      const stored = await loadContract(ctx.host.kv, input.clientId, input.workspaceId);
      if (stored === "missing") {
        return {
          ok: false,
          status: "not_found",
          clientId: input.clientId,
          workspaceId: input.workspaceId,
          implementationAuthorised: false,
          message: "No contract is stored for this client and workspace.",
        };
      }
      if (stored === "invalid") {
        return refusal(
          "invalid_record",
          "The stored contract could not be read. It was not modified.",
        );
      }
      return {
        ok: true,
        status: stored.status,
        tenantBinding: tenant.tenantBinding,
        orchestratorVersion: stored.orchestratorVersion,
        version: stored.version,
        contentHash: stored.contentHash,
        recordedAtUtc: stored.recordedAtUtc,
        updatedAtUtc: stored.updatedAtUtc,
        implementationAuthorised: stored.implementationAuthorised,
        notAuthorised: NOT_AUTHORISED,
        quickWin: stored.quickWin,
        unknownConfiguration: stored.unknownConfiguration,
        untrustedContentFlags: stored.untrustedContentFlags,
        controlGaps: stored.controlGaps,
        latestApproval: stored.latestApproval,
        contract: stored.contract,
      };
    } catch {
      return refusal(
        "store_unavailable",
        "The contract store could not be read. No record was changed.",
      );
    }
  },
});
