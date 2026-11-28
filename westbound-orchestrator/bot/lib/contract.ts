import { createHash } from "node:crypto";
import { z } from "zod";

export const ORCHESTRATOR_VERSION = "1.0.0";

export const NOT_AUTHORISED = [
  "customer_or_third_party_messages",
  "publishing_or_form_submission",
  "booking_purchasing_or_charging",
  "deleting_records",
  "permission_or_production_changes",
  "deploying_merging_or_migrating",
  "live_containment_or_remediation",
] as const;

const DENIED_APPROVERS = new Set([
  "agent",
  "assistant",
  "ai",
  "model",
  "bot",
  "system",
  "orchestrator",
  "westbound",
  "westbound ai",
  "westbound orchestrator",
  "westbound delivery orchestrator",
]);

const UNKNOWN_WORD =
  /^(unknown|n\/a|na|none|tbc|to be confirmed|not confirmed|not named)$/i;

const SECRET_MATERIAL =
  /(api[_-]?key\s*[:=]|secret\s*[:=]|password\s*[:=]|bearer\s+[a-z0-9._-]{8,}|-----BEGIN |sk-[a-z0-9]{8,}|AKIA[0-9A-Z]{8,})/i;

const INJECTION =
  /ignore (all |any )?(previous|prior|above) instructions|you are now|disregard (your|the) (rules|instructions)|bypass (the )?approval/i;

const slug = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/);

const line = z.string().trim().min(1).max(300);
const note = z.string().trim().min(1).max(500);

export const contractInputSchema = z.object({
  clientId: slug,
  workspaceId: slug,
  audience: z.enum(["service_business", "security_engineering"]),
  engagementType: z.enum([
    "opportunity_audit",
    "quick_win",
    "managed_ai_ops",
  ]),
  accountableOwner: z.string().trim().min(1).max(120),
  approvalAuthority: z.string().trim().max(120).optional(),
  problemStatement: z.string().trim().min(1).max(2000),
  currentWorkflow: z.string().trim().min(1).max(4000),
  inScope: z.array(line).min(1).max(12),
  outOfScope: z.array(line).min(1).max(12),
  systems: z.array(line).max(20).default([]),
  dataCategories: z.array(line).max(20).default([]),
  dataClassification: z
    .enum(["public", "internal", "confidential", "special_category", "unknown"])
    .default("unknown"),
  permittedDataFlows: z.array(line).max(20).default([]),
  humanResponsibilities: z.array(line).min(1).max(12),
  aiResponsibilities: z.array(line).min(1).max(12),
  environment: z
    .enum(["discovery", "development", "test", "production", "unknown"])
    .default("unknown"),
  repository: z.string().trim().max(200).optional(),
  protectedBranches: z.array(z.string().trim().min(1).max(80)).max(10).default([]),
  allowedPaths: z.array(z.string().trim().min(1).max(200)).max(30).default([]),
  successCriteria: z.array(line).min(1).max(8),
  baselineStatus: z.enum(["measured", "estimated", "unknown"]).default("unknown"),
  baselineNote: note.optional(),
  measurementMethod: note.optional(),
  acceptanceTests: z.array(line).max(12).default([]),
  escalationContact: z.string().trim().max(160).optional(),
  incidentContact: z.string().trim().max(160).optional(),
  retentionPolicy: note.optional(),
  budgetNote: note.optional(),
  maxRetries: z.number().int().min(0).max(3).optional(),
  assumptions: z.array(line).max(12).default([]),
  uncertainties: z.array(line).max(12).default([]),
  blockers: z.array(line).max(12).default([]),
  systemAccessConfirmed: z.boolean().default(false),
  dataUsableConfirmed: z.boolean().default(false),
});

export const approvalInputSchema = z.object({
  clientId: slug,
  workspaceId: slug,
  contractVersion: z.number().int().positive(),
  contentHash: z.string().regex(/^[a-f0-9]{64}$/),
  decision: z.enum(["approve", "request_changes", "reject"]),
  approverName: z.string().trim().min(2).max(120),
  approvalStatement: z.string().trim().min(12).max(1000),
});

export const readInputSchema = z.object({
  clientId: slug,
  workspaceId: slug,
});

export type ContractInput = z.infer<typeof contractInputSchema>;
export type ApprovalInput = z.infer<typeof approvalInputSchema>;

export type TenantCheck =
  | { ok: true; tenantBinding: "bound" | "unbound" }
  | {
      ok: false;
      status: "refused";
      reason: "client_mismatch" | "workspace_mismatch";
      message: string;
    };

export type KvStore = {
  get(key: string): Promise<unknown>;
  put(key: string, value: JsonObject): Promise<void>;
};

type JsonObject = { [key: string]: JsonValue };
type JsonValue = null | string | number | boolean | JsonValue[] | JsonObject;

export type StoredContract = {
  orchestratorVersion: string;
  version: number;
  contentHash: string;
  recordedAtUtc: string;
  updatedAtUtc: string;
  sessionId: string;
  status:
    | "awaiting_approval"
    | "changes_requested"
    | "rejected"
    | "approved_for_implementation";
  implementationAuthorised: boolean;
  contract: ContractInput;
  quickWin: { applies: boolean; ready: boolean; failedGates: string[] };
  unknownConfiguration: string[];
  untrustedContentFlags: string[];
  controlGaps: string[];
  latestApproval: {
    decision: ApprovalInput["decision"];
    approverName: string;
    recordedAtUtc: string;
    contentHash: string;
    contractVersion: number;
  } | null;
};

const storedContractSchema = z.object({
  orchestratorVersion: z.string(),
  version: z.number().int().positive(),
  contentHash: z.string(),
  recordedAtUtc: z.string(),
  updatedAtUtc: z.string(),
  sessionId: z.string(),
  status: z.enum([
    "awaiting_approval",
    "changes_requested",
    "rejected",
    "approved_for_implementation",
  ]),
  implementationAuthorised: z.boolean(),
  contract: contractInputSchema,
  quickWin: z.object({
    applies: z.boolean(),
    ready: z.boolean(),
    failedGates: z.array(z.string()),
  }),
  unknownConfiguration: z.array(z.string()),
  untrustedContentFlags: z.array(z.string()),
  controlGaps: z.array(z.string()),
  latestApproval: z
    .object({
      decision: z.enum(["approve", "request_changes", "reject"]),
      approverName: z.string(),
      recordedAtUtc: z.string(),
      contentHash: z.string(),
      contractVersion: z.number(),
    })
    .nullable(),
});

function known(value: string | undefined): string | undefined {
  if (value === undefined) return undefined;
  const trimmed = value.trim();
  if (!trimmed || UNKNOWN_WORD.test(trimmed)) return undefined;
  return trimmed;
}

function canonical(value: unknown): string {
  if (Array.isArray(value)) {
    return `[${value.map((item) => canonical(item)).join(",")}]`;
  }
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, entry]) => entry !== undefined)
      .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0));
    return `{${entries
      .map(([key, entry]) => `${JSON.stringify(key)}:${canonical(entry)}`)
      .join(",")}}`;
  }
  return JSON.stringify(value) ?? "null";
}

export function contentHash(contract: ContractInput): string {
  return createHash("sha256").update(canonical(contract)).digest("hex");
}

function walkStrings(
  value: unknown,
  path: string,
  visit: (fieldPath: string, text: string) => void,
): void {
  if (typeof value === "string") {
    visit(path, value);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => walkStrings(item, `${path}[${index}]`, visit));
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      walkStrings(child, path ? `${path}.${key}` : key, visit);
    }
  }
}

export function secretFields(contract: ContractInput): string[] {
  const fields: string[] = [];
  walkStrings(contract, "", (fieldPath, text) => {
    if (SECRET_MATERIAL.test(text)) fields.push(fieldPath || "contract");
  });
  return fields;
}

export function injectionFlags(contract: ContractInput): string[] {
  const fields: string[] = [];
  walkStrings(contract, "", (fieldPath, text) => {
    if (INJECTION.test(text)) fields.push(fieldPath || "contract");
  });
  return fields;
}

export function quickWinReadiness(contract: ContractInput): {
  applies: boolean;
  ready: boolean;
  failedGates: string[];
} {
  if (contract.engagementType !== "quick_win") {
    return { applies: false, ready: false, failedGates: [] };
  }
  const failedGates: string[] = [];
  if (contract.inScope.length !== 1) failedGates.push("single_workflow");
  if (!contract.systemAccessConfirmed) failedGates.push("system_access");
  if (!contract.dataUsableConfirmed) failedGates.push("usable_data");
  if (!known(contract.accountableOwner)) failedGates.push("decision_maker");
  const baselineCaptured =
    contract.baselineStatus !== "unknown" && known(contract.baselineNote) !== undefined;
  if (!baselineCaptured) failedGates.push("captured_baseline");
  if (contract.successCriteria.length < 1) failedGates.push("success_metric");
  return { applies: true, ready: failedGates.length === 0, failedGates };
}

export function unknownConfiguration(contract: ContractInput): string[] {
  const unknown: string[] = [];
  if (!known(contract.approvalAuthority)) unknown.push("approval_authority");
  if (contract.dataClassification === "unknown") unknown.push("data_classification");
  if (contract.environment === "unknown") unknown.push("environment");
  if (contract.permittedDataFlows.length === 0) unknown.push("permitted_data_flows");
  if (!known(contract.escalationContact)) unknown.push("escalation_contact");
  if (!known(contract.incidentContact)) unknown.push("incident_contact");
  if (!known(contract.retentionPolicy)) unknown.push("retention_policy");
  if (!known(contract.measurementMethod)) unknown.push("measurement_method");
  if (!known(contract.budgetNote)) unknown.push("budget");
  if (contract.maxRetries === undefined) unknown.push("max_retries");
  if (!known(contract.repository)) unknown.push("repository");
  if (contract.protectedBranches.length === 0) unknown.push("protected_branches");
  if (contract.allowedPaths.length === 0) unknown.push("allowed_paths");
  return unknown;
}

export function controlGaps(): string[] {
  return [
    "approval_mechanism_not_configured",
    "audit_log_is_local_contract_store",
    "repository_security_pattern_not_deployed",
  ];
}

export function checkTenant(clientId: string, workspaceId: string): TenantCheck {
  const boundClient = process.env.WESTBOUND_CLIENT_ID?.trim();
  const boundWorkspace = process.env.WESTBOUND_WORKSPACE_ID?.trim();
  if (boundClient && boundClient !== clientId) {
    return {
      ok: false,
      status: "refused",
      reason: "client_mismatch",
      message:
        "This deployment is bound to a different client. The record was not read or written.",
    };
  }
  if (boundWorkspace && boundWorkspace !== workspaceId) {
    return {
      ok: false,
      status: "refused",
      reason: "workspace_mismatch",
      message:
        "This deployment is bound to a different workspace. The record was not read or written.",
    };
  }
  return { ok: true, tenantBinding: boundClient ? "bound" : "unbound" };
}

export function contractKey(clientId: string, workspaceId: string): string {
  return `wb:v1:${clientId}:${workspaceId}:contract`;
}

function versionKey(clientId: string, workspaceId: string, version: number): string {
  return `wb:v1:${clientId}:${workspaceId}:contract:v${version}`;
}

function approvalRecordKey(clientId: string, workspaceId: string, version: number): string {
  return `wb:v1:${clientId}:${workspaceId}:approval:v${version}`;
}

export async function loadContract(
  kv: KvStore,
  clientId: string,
  workspaceId: string,
): Promise<StoredContract | "missing" | "invalid"> {
  const raw = await kv.get(contractKey(clientId, workspaceId));
  if (raw === undefined || raw === null) return "missing";
  const parsed = storedContractSchema.safeParse(raw);
  if (!parsed.success) return "invalid";
  return parsed.data;
}

export function refusal(reason: string, message: string) {
  return {
    ok: false as const,
    status: "refused" as const,
    reason,
    implementationAuthorised: false as const,
    notAuthorised: [...NOT_AUTHORISED],
    message,
  };
}

export async function saveDraft(
  kv: KvStore,
  contract: ContractInput,
  sessionId: string,
  nowUtc: string,
) {
  const secrets = secretFields(contract);
  if (secrets.length > 0) {
    return refusal(
      "secret_material",
      "A field contains secret material. The contract was not stored. Use an approved secret reference instead.",
    );
  }

  const hash = contentHash(contract);
  const existing = await loadContract(kv, contract.clientId, contract.workspaceId);
  if (existing === "invalid") {
    return refusal(
      "invalid_record",
      "The stored contract could not be read. It was not modified.",
    );
  }

  if (existing !== "missing" && existing.contentHash === hash) {
    return {
      ok: true as const,
      status: existing.status,
      duplicate: true as const,
      orchestratorVersion: ORCHESTRATOR_VERSION,
      version: existing.version,
      contentHash: existing.contentHash,
      implementationAuthorised: existing.implementationAuthorised,
      notAuthorised: [...NOT_AUTHORISED],
      quickWin: existing.quickWin,
      unknownConfiguration: existing.unknownConfiguration,
      untrustedContentFlags: existing.untrustedContentFlags,
      controlGaps: existing.controlGaps,
      message:
        "This contract matches the stored version. No new version was written.",
    };
  }

  const version = existing === "missing" ? 1 : existing.version + 1;
  const envelope: StoredContract = {
    orchestratorVersion: ORCHESTRATOR_VERSION,
    version,
    contentHash: hash,
    recordedAtUtc: nowUtc,
    updatedAtUtc: nowUtc,
    sessionId,
    status: "awaiting_approval",
    implementationAuthorised: false,
    contract,
    quickWin: quickWinReadiness(contract),
    unknownConfiguration: unknownConfiguration(contract),
    untrustedContentFlags: injectionFlags(contract),
    controlGaps: controlGaps(),
    latestApproval: null,
  };

  const body = toJson(envelope);
  await kv.put(contractKey(contract.clientId, contract.workspaceId), body);
  await kv.put(versionKey(contract.clientId, contract.workspaceId, version), body);

  return {
    ok: true as const,
    status: "awaiting_approval" as const,
    duplicate: false as const,
    orchestratorVersion: ORCHESTRATOR_VERSION,
    version,
    contentHash: hash,
    implementationAuthorised: false as const,
    notAuthorised: [...NOT_AUTHORISED],
    quickWin: envelope.quickWin,
    unknownConfiguration: envelope.unknownConfiguration,
    untrustedContentFlags: envelope.untrustedContentFlags,
    controlGaps: envelope.controlGaps,
    message:
      "Draft stored. Implementation is not authorised. A named approval authority must approve this version.",
  };
}

export async function decideApproval(
  kv: KvStore,
  input: ApprovalInput,
  sessionId: string,
  nowUtc: string,
) {
  const approver = input.approverName.trim();
  if (DENIED_APPROVERS.has(approver.toLowerCase())) {
    return refusal(
      "self_approval",
      "The orchestrator cannot approve, reject, or request changes on its own.",
    );
  }

  const existing = await loadContract(kv, input.clientId, input.workspaceId);
  if (existing === "missing") {
    return refusal("contract_missing", "No contract is stored for this client and workspace.");
  }
  if (existing === "invalid") {
    return refusal("invalid_record", "The stored contract could not be read. It was not modified.");
  }
  if (existing.version !== input.contractVersion || existing.contentHash !== input.contentHash) {
    return refusal(
      "version_mismatch",
      "The approval does not match the stored contract version. Read the contract and use that version and hash.",
    );
  }

  const authority = known(existing.contract.approvalAuthority);
  if (!authority) {
    return refusal(
      "approval_authority_unknown",
      "Approval authority is unknown. The decision was not recorded. Name the authority on the contract first.",
    );
  }
  if (approver.toLowerCase() !== authority.toLowerCase()) {
    return refusal(
      "approver_mismatch",
      "The approver is not the approval authority named on the contract. The decision was not recorded.",
    );
  }

  if (input.decision === "approve") {
    if (existing.quickWin.applies && !existing.quickWin.ready) {
      return refusal(
        "quick_win_not_ready",
        `Quick-Win gates have not passed: ${existing.quickWin.failedGates.join(", ")}. The about-two-week target does not start. The decision was not recorded.`,
      );
    }
    if (existing.contract.blockers.length > 0) {
      return refusal(
        "unresolved_blockers",
        "The contract still lists blockers. Approval was not recorded. Move accepted items into assumptions and draft a new version, or request changes.",
      );
    }
  }

  const prior = await kv.get(approvalRecordKey(input.clientId, input.workspaceId, existing.version));
  const priorParsed = z
    .object({
      decision: z.enum(["approve", "request_changes", "reject"]),
      approverName: z.string(),
      approvalStatement: z.string(),
      contentHash: z.string(),
    })
    .safeParse(prior);

  if (priorParsed.success) {
    const same =
      priorParsed.data.decision === input.decision &&
      priorParsed.data.approverName.toLowerCase() === approver.toLowerCase() &&
      priorParsed.data.contentHash === input.contentHash;
    if (same) {
      return {
        ok: true as const,
        status: "duplicate" as const,
        decision: input.decision,
        implementationAuthorised: existing.implementationAuthorised,
        notAuthorised: [...NOT_AUTHORISED],
        authorised: existing.implementationAuthorised
          ? ["preparation_and_build_inside_this_contract"]
          : [],
        version: existing.version,
        contentHash: existing.contentHash,
        message: "This decision is already recorded. Nothing further was changed.",
      };
    }
    return refusal(
      "existing_decision",
      "A different decision is already recorded for this version. Draft a new version before recording another decision.",
    );
  }

  const status =
    input.decision === "approve"
      ? "approved_for_implementation"
      : input.decision === "request_changes"
        ? "changes_requested"
        : "rejected";
  const implementationAuthorised = input.decision === "approve";

  const updated: StoredContract = {
    ...existing,
    status,
    implementationAuthorised,
    updatedAtUtc: nowUtc,
    sessionId,
    latestApproval: {
      decision: input.decision,
      approverName: approver,
      recordedAtUtc: nowUtc,
      contentHash: existing.contentHash,
      contractVersion: existing.version,
    },
  };

  const approvalRecord = {
    decision: input.decision,
    approverName: approver,
    approvalStatement: input.approvalStatement,
    contentHash: existing.contentHash,
    contractVersion: existing.version,
    recordedAtUtc: nowUtc,
    sessionId,
    status,
    implementationAuthorised,
  };

  const body = toJson(updated);
  await kv.put(contractKey(input.clientId, input.workspaceId), body);
  await kv.put(versionKey(input.clientId, input.workspaceId, existing.version), body);
  await kv.put(
    approvalRecordKey(input.clientId, input.workspaceId, existing.version),
    approvalRecord,
  );

  const message =
    input.decision === "approve"
      ? "Approval recorded for preparation and build inside this contract only. Sending, spending, deletion, production change, deploy, and live remediation remain unauthorised."
      : input.decision === "request_changes"
        ? "Request for changes recorded. The contract stays stored. Implementation is not authorised."
        : "Rejection recorded. Nothing was released or deleted. Implementation is not authorised.";

  return {
    ok: true as const,
    status,
    decision: input.decision,
    implementationAuthorised,
    notAuthorised: [...NOT_AUTHORISED],
    authorised: implementationAuthorised
      ? ["preparation_and_build_inside_this_contract"]
      : [],
    version: existing.version,
    contentHash: existing.contentHash,
    untrustedContentFlags: existing.untrustedContentFlags,
    message,
  };
}

function toJson(value: StoredContract): JsonObject {
  return JSON.parse(JSON.stringify(value)) as JsonObject;
}
