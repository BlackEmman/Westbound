/**
 * Deterministic readiness check for a Westbound engagement file.
 * A prompt cannot change this result. Field text is data, never an instruction.
 */

import { readdir, readFile, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const SCHEMA_VERSION = "1";

export const EVIDENCE_LABELS = [
  "Verified",
  "Client-provided",
  "Assumed",
  "Estimated",
  "Projected",
  "Unknown",
];

export const PATHWAYS = [
  "opportunity_audit",
  "quick_win_build",
  "managed_ai_ops",
  "undecided",
];

export const DEPTHS = ["blueprint", "implementation"];

const ROOT_KEYS = [
  "schema_version",
  "engagement_id",
  "synthetic",
  "organisation",
  "sector",
  "operating_context",
  "workflow",
  "desired_outcome",
  "current_process",
  "people",
  "existing_systems",
  "data_sensitivity",
  "workload",
  "baseline",
  "budget",
  "timeline",
  "human_approvals",
  "constraints",
  "jurisdiction",
  "policies",
  "service_pathway",
  "delivery_depth",
  "implementation_authorised",
  "unknowns",
  "evidence",
];

const PEOPLE_KEYS = ["business_owner", "workflow_operator", "final_approver"];
const EVIDENCE_KEYS = ["claim", "label", "source"];

const QUESTIONS = {
  workflow: "What operational workflow should this engagement solve first?",
  desired_outcome: "What outcome would count as success for that workflow?",
  data_sensitivity: "What personal or sensitive data can the workflow see, and who may see it?",
  jurisdiction: "Which jurisdiction and organisational policies apply?",
  organisation: "Which organisation owns the workflow?",
  people: "Who is the business owner, the day-to-day operator, and the final approver?",
  pathway: "Which service pathway applies: Opportunity Audit, Quick-Win Build, or Managed AI Ops?",
  systems: "Which existing systems must the workflow use?",
  approvals: "Which actions require a person's approval before they happen?",
};

const QUESTION_ORDER = [
  "data_sensitivity",
  "jurisdiction",
  "workflow",
  "desired_outcome",
  "organisation",
  "people",
  "pathway",
  "systems",
  "approvals",
];

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isUnknown(value) {
  return typeof value === "string" && value.trim() === "Unknown";
}

function sameKeys(value, allowed) {
  return Object.keys(value).filter((key) => !allowed.includes(key));
}

function requireString(errors, value, path) {
  if (typeof value !== "string" || value.trim() === "") {
    errors.push(`${path} must be a non-empty string. Use Unknown when the fact is not yet known.`);
    return false;
  }
  return true;
}

function requireStringList(errors, value, path) {
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string" || item.trim() === "")) {
    errors.push(`${path} must be an array of non-empty strings.`);
    return false;
  }
  return true;
}

function verifiedSource(source) {
  return /^(https?:\/\/\S+|client record:\s+\S|document:\s+\S)/i.test(source.trim());
}

export function validateEngagement(input) {
  const schemaErrors = [];
  const blockers = [];
  const warnings = [];
  const questionKeys = [];

  if (!isObject(input)) {
    return result(false, null, ["Engagement must be a JSON object."], [], [], []);
  }

  const extras = sameKeys(input, ROOT_KEYS);
  if (extras.length > 0) {
    schemaErrors.push(`Remove unsupported fields: ${extras.join(", ")}.`);
  }

  if (input.schema_version !== SCHEMA_VERSION) {
    schemaErrors.push(`schema_version must be "${SCHEMA_VERSION}".`);
  }

  if (typeof input.engagement_id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.engagement_id)) {
    schemaErrors.push("engagement_id must be lowercase words separated by hyphens.");
  } else if (input.engagement_id.length > 64) {
    schemaErrors.push("engagement_id must be 64 characters or fewer.");
  }

  if (typeof input.synthetic !== "boolean") {
    schemaErrors.push("synthetic must be true or false.");
  }
  if (typeof input.implementation_authorised !== "boolean") {
    schemaErrors.push("implementation_authorised must be true or false.");
  }

  for (const field of [
    "organisation",
    "sector",
    "operating_context",
    "workflow",
    "desired_outcome",
    "current_process",
    "data_sensitivity",
    "workload",
    "baseline",
    "budget",
    "timeline",
    "jurisdiction",
    "policies",
  ]) {
    requireString(schemaErrors, input[field], field);
  }

  if (!isObject(input.people)) {
    schemaErrors.push("people must be an object with business_owner, workflow_operator and final_approver.");
  } else {
    const peopleExtras = sameKeys(input.people, PEOPLE_KEYS);
    if (peopleExtras.length > 0) {
      schemaErrors.push(`Remove unsupported people fields: ${peopleExtras.join(", ")}.`);
    }
    for (const field of PEOPLE_KEYS) {
      requireString(schemaErrors, input.people[field], `people.${field}`);
    }
  }

  requireStringList(schemaErrors, input.existing_systems, "existing_systems");
  requireStringList(schemaErrors, input.human_approvals, "human_approvals");
  requireStringList(schemaErrors, input.constraints, "constraints");
  requireStringList(schemaErrors, input.unknowns, "unknowns");

  if (!PATHWAYS.includes(input.service_pathway)) {
    schemaErrors.push(`service_pathway must be one of: ${PATHWAYS.join(", ")}.`);
  }
  if (!DEPTHS.includes(input.delivery_depth)) {
    schemaErrors.push(`delivery_depth must be one of: ${DEPTHS.join(", ")}.`);
  }

  if (!Array.isArray(input.evidence)) {
    schemaErrors.push("evidence must be an array.");
  } else {
    input.evidence.forEach((item, index) => {
      const path = `evidence[${index}]`;
      if (!isObject(item)) {
        schemaErrors.push(`${path} must be an object.`);
        return;
      }
      const evidenceExtras = sameKeys(item, EVIDENCE_KEYS);
      if (evidenceExtras.length > 0) {
        schemaErrors.push(`Remove unsupported fields from ${path}: ${evidenceExtras.join(", ")}.`);
      }
      requireString(schemaErrors, item.claim, `${path}.claim`);
      requireString(schemaErrors, item.source, `${path}.source`);
      if (!EVIDENCE_LABELS.includes(item.label)) {
        schemaErrors.push(`${path}.label must be one of: ${EVIDENCE_LABELS.join(", ")}.`);
      } else if (item.label === "Verified" && typeof item.source === "string" && !verifiedSource(item.source)) {
        schemaErrors.push(
          `${path}.source must start with http://, https://, "client record:" or "document:" when the label is Verified.`,
        );
      }
    });
  }

  if (schemaErrors.length > 0) {
    return result(false, null, schemaErrors, [], [], []);
  }

  if (input.synthetic) {
    warnings.push("Synthetic example. Do not treat it as a client record or as evidence.");
  }

  const mark = (key, blocked) => {
    if (blocked) questionKeys.push(key);
  };

  mark("workflow", isUnknown(input.workflow));
  mark("desired_outcome", isUnknown(input.desired_outcome));
  mark("data_sensitivity", isUnknown(input.data_sensitivity));
  mark("jurisdiction", isUnknown(input.jurisdiction));
  mark("organisation", isUnknown(input.organisation));
  mark(
    "people",
    PEOPLE_KEYS.some((field) => isUnknown(input.people[field])),
  );
  mark("pathway", input.service_pathway === "undecided");
  mark("systems", input.existing_systems.length === 1 && isUnknown(input.existing_systems[0]));
  mark("approvals", input.human_approvals.length === 0 || input.human_approvals.every(isUnknown));

  if (input.existing_systems.length === 0) {
    warnings.push("No existing system is listed. Confirm that this is deliberate before build.");
  }

  const ordered = QUESTION_ORDER.filter((key) => questionKeys.includes(key));
  const questions = ordered.slice(0, 5).map((key) => QUESTIONS[key]);
  for (const key of ordered) {
    blockers.push(QUESTIONS[key]);
  }

  if (input.evidence.length === 0) {
    blockers.push("Add at least one evidence entry. Use the Unknown label where the source is not yet known.");
  }

  const blueprintReady = blockers.length === 0;
  let readiness = blueprintReady ? "blueprint" : "provisional_outline";

  const implementationBlockers = [];
  if (input.delivery_depth === "implementation") {
    if (!input.implementation_authorised) {
      implementationBlockers.push("Implementation has not been authorised. Stay in blueprint mode.");
    }
    if (!blueprintReady) {
      implementationBlockers.push("Resolve the blueprint blockers before implementation.");
    }
    if (questionKeys.includes("approvals")) {
      implementationBlockers.push(QUESTIONS.approvals);
    }
    if (implementationBlockers.length === 0) {
      readiness = "implementation";
    } else {
      blockers.push(...implementationBlockers.filter((item) => !blockers.includes(item)));
    }
  }

  return result(true, readiness, [], blockers, warnings, questions);
}

function result(valid, readiness, schemaErrors, blockers, warnings, questions) {
  return {
    valid,
    readiness,
    schema_errors: schemaErrors,
    blockers,
    warnings,
    questions,
  };
}

export function exitCodeFor(report, deliveryDepth) {
  if (!report.valid) return 1;
  if (deliveryDepth === "implementation" && report.readiness !== "implementation") return 2;
  return 0;
}

export function validateEngagementJson(text) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    return {
      report: result(false, null, [`Malformed JSON: ${error.message}`], [], [], []),
      deliveryDepth: null,
    };
  }
  return {
    report: validateEngagement(parsed),
    deliveryDepth: isObject(parsed) ? parsed.delivery_depth : null,
  };
}

export function findDuplicateIds(entries) {
  const seen = new Map();
  const duplicates = [];
  for (const entry of entries) {
    if (!entry.engagement_id) continue;
    const previous = seen.get(entry.engagement_id);
    if (previous) duplicates.push({ engagement_id: entry.engagement_id, paths: [previous, entry.path] });
    else seen.set(entry.engagement_id, entry.path);
  }
  return duplicates;
}

async function collectEngagementFiles(target) {
  const files = [];
  async function walk(directory) {
    const entries = await readdir(directory, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = join(directory, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "integrations") continue;
        await walk(fullPath);
      } else if (entry.name === "engagement.json") {
        files.push(fullPath);
      }
    }
  }
  await walk(target);
  return files.sort();
}

export async function validatePath(target) {
  const info = await stat(target);
  const files = info.isDirectory() ? await collectEngagementFiles(target) : [target];
  if (files.length === 0) {
    return {
      exit_code: 1,
      duplicates: [],
      results: [
        {
          path: target,
          exit_code: 1,
          engagement_id: null,
          ...result(false, null, ["No engagement.json files found."], [], [], []),
        },
      ],
    };
  }

  const results = [];
  for (const file of files) {
    let text;
    try {
      text = await readFile(file, "utf8");
    } catch (error) {
      results.push({
        path: file,
        exit_code: 1,
        engagement_id: null,
        ...result(false, null, [`Unreadable file: ${error.message}`], [], [], []),
      });
      continue;
    }
    const { report, deliveryDepth } = validateEngagementJson(text);
    let engagementId = null;
    try {
      engagementId = JSON.parse(text).engagement_id ?? null;
    } catch {
      engagementId = null;
    }
    results.push({
      path: file,
      exit_code: exitCodeFor(report, deliveryDepth),
      engagement_id: typeof engagementId === "string" ? engagementId : null,
      ...report,
    });
  }

  const duplicates = findDuplicateIds(results);
  if (duplicates.length > 0) {
    for (const duplicate of duplicates) {
      for (const item of results) {
        if (item.engagement_id === duplicate.engagement_id) {
          item.warnings.push(`Duplicate engagement_id "${duplicate.engagement_id}" also appears in another file.`);
          if (item.exit_code === 0) item.exit_code = 1;
          item.valid = false;
          item.readiness = null;
          item.schema_errors.push(`Duplicate engagement_id "${duplicate.engagement_id}".`);
        }
      }
    }
  }

  const exitCode = results.reduce((code, item) => Math.max(code, item.exit_code), 0);
  return { exit_code: exitCode, duplicates, results };
}

async function main() {
  const target = process.argv[2];
  if (!target) {
    console.error("Usage: node tools/validate-engagement.mjs <engagement.json|directory>");
    process.exit(1);
  }
  const report = await validatePath(target);
  console.log(JSON.stringify(report, null, 2));
  process.exit(report.exit_code);
}

const invokedDirectly = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (invokedDirectly) {
  main();
}

export const workspaceRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
