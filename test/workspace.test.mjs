import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile, readdir } from "node:fs/promises";
import { join, relative } from "node:path";
import { promisify } from "node:util";
import test from "node:test";

import { workspaceRoot } from "../tools/validate-engagement.mjs";

const run = promisify(execFile);

const banned = [
  ["organi", "zation"].join(""),
  ["organi", "zations"].join(""),
  ["priori", "tize"].join(""),
  ["optimi", "ze"].join(""),
  ["analy", "ze"].join(""),
  ["behavi", "or"].join(""),
  ["behavi", "ors"].join(""),
  ["colo", "r"].join(""),
  ["colo", "rs"].join(""),
  ["cente", "r"].join(""),
  ["authori", "zed"].join(""),
  ["model", "ing"].join(""),
];

function stripStyle(html) {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!DOCTYPE[^>]*>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");
}

async function textFiles(directory, found = []) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === "integrations") continue;
    const fullPath = join(directory, entry.name);
    const rel = relative(workspaceRoot, fullPath);
    if (rel.startsWith(join(".cursor", "skills", "motion")) || rel === join(".cursor", "agents", "motion-reviewer.md") || rel === join(".cursor", "rules", "motion.mdc")) continue;
    if (rel === join("workspace", "src", "components", "MicroSlats.jsx") || rel === join("workspace", "src", "Field.jsx")) continue;
    if (rel === join("workspace", "src", "components", "LICENSE.md")) continue;
    if (entry.isDirectory()) await textFiles(fullPath, found);
    else if (/\.(md|html|mjs|json|mdc|jsx)$/.test(entry.name) && entry.name !== "workspace.test.mjs") found.push(fullPath);
  }
  return found;
}

test("WB-T16 original prose keeps the house spelling", async () => {
  const files = await textFiles(workspaceRoot);
  const failures = [];
  for (const file of files) {
    let text = await readFile(file, "utf8");
    if (file.endsWith(".html")) text = stripStyle(text);
    for (const word of banned) {
      const pattern = new RegExp(`\\b${word}\\b`, "i");
      if (pattern.test(text)) failures.push(`${file} contains ${word}`);
    }
  }
  assert.deepEqual(failures, []);
});

test("WB-T17 the desk does not invent clients, greetings or unchecked claims", async () => {
  const html = await readFile(join(workspaceRoot, "workspace/src/Desk.jsx"), "utf8");
  const markup = html.slice(html.indexOf("return ("));
  const visible = [...markup.matchAll(/>([^<{]+)</g)].map((match) => match[1]).join("\n");
  assert.doesNotMatch(visible, /Good morning|Emma Collins|Murray|supercharge|AI-powered|!/);
  assert.match(html, /Not legal advice/);
  assert.match(html, /Damir Sokolovsky/);
  assert.match(html, /620163eedb3529d9cd23a3994ed8d287d06f760d/);
  assert.match(html, /https:\/\/github.com\/heydamir\/unslop/);
  assert.match(html, /motion-ai@14\.2\.0/);
  assert.match(html, /https:\/\/mcp\.motion\.dev/);
  assert.match(html, /5c2e8bdabf5bc0a718b033b83a4d387c9c53f28d/);
  assert.match(html, /https:\/\/ux\.redhat\.com/);
  assert.match(html, /not Westbound/);
  assert.match(html, /Micro Slats/);
  assert.match(html, /David Haz/);
});

test("WB-T18 the unslop submodule stays on the reviewed commit", async () => {
  const pin = JSON.parse(await readFile(join(workspaceRoot, "integrations/unslop.pin.json"), "utf8"));
  const { stdout } = await run("git", ["-C", join(workspaceRoot, "integrations/unslop"), "rev-parse", "HEAD"]);
  assert.equal(stdout.trim(), pin.commit);
  assert.equal(pin.modified, false);
  assert.equal(pin.licence, "CC-BY-4.0");
});

test("WB-T19 Motion AI Kit is installed for Cursor without a secret", async () => {
  const pin = JSON.parse(await readFile(join(workspaceRoot, "integrations/motion-ai.pin.json"), "utf8"));
  const mcp = JSON.parse(await readFile(join(workspaceRoot, ".cursor/mcp.json"), "utf8"));
  const skill = await readFile(join(workspaceRoot, ".cursor/skills/motion/SKILL.md"), "utf8");
  const architect = await readFile(join(workspaceRoot, ".cursor/rules/westbound-architect.mdc"), "utf8");
  assert.equal(pin.version, "14.2.0");
  assert.equal(pin.motion_plus_signed_in, false);
  assert.equal(pin.modified, false);
  assert.deepEqual(Object.keys(mcp.mcpServers).sort(), ["motion", "motion-plus"]);
  assert.equal(mcp.mcpServers.motion.url, pin.servers.motion);
  assert.equal(mcp.mcpServers["motion-plus"].url, pin.servers["motion-plus"]);
  assert.doesNotMatch(JSON.stringify(mcp), /token|password|secret|apiKey/i);
  assert.match(skill, /^---\nname: motion/);
  assert.match(architect, /implementation_authorised/);
  await assert.rejects(readFile(join(workspaceRoot, ".claude/skills/motion/SKILL.md")));
});

test("WB-T20 the Red Hat Design System pin matches the checkout", async () => {
  const root = join(workspaceRoot, "integrations/red-hat-design-system");
  const pin = JSON.parse(await readFile(join(workspaceRoot, "integrations/red-hat-design-system.pin.json"), "utf8"));
  const gitmodules = await readFile(join(workspaceRoot, ".gitmodules"), "utf8");
  const licence = await readFile(join(root, "LICENCE.md"), "utf8");
  const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
  const head = await run("git", ["-C", root, "rev-parse", "HEAD"]);
  const nested = await run("git", ["-C", join(root, "docs/ai-guidelines"), "rev-parse", "HEAD"]);
  const status = await run("git", ["-C", root, "status", "--porcelain"]);
  assert.equal(head.stdout.trim(), pin.commit);
  assert.equal(nested.stdout.trim(), pin.nested.commit);
  assert.equal(pin.modified, false);
  assert.equal(pin.version, "5.0.0");
  assert.equal(pkg.name, "@rhds/elements");
  assert.equal(pkg.version, pin.version);
  assert.match(licence, /Copyright 2022 Red Hat, Inc\./);
  assert.match(gitmodules, /https:\/\/github\.com\/RedHat-UX\/red-hat-design-system\.git/);
  assert.doesNotMatch(gitmodules, /x-access-token|ghp_|github_pat_/);
  assert.equal(status.stdout.trim(), "");
});

test("WB-T21 Micro Slats stays the supplied component and uses the Westbound field", async () => {
  const pkg = JSON.parse(await readFile(join(workspaceRoot, "package.json"), "utf8"));
  const component = await readFile(join(workspaceRoot, "workspace/src/components/MicroSlats.jsx"), "utf8");
  const field = await readFile(join(workspaceRoot, "workspace/src/Field.jsx"), "utf8");
  const licence = await readFile(join(workspaceRoot, "workspace/src/components/LICENSE.md"), "utf8");
  assert.equal(pkg.dependencies.ogl, "1.0.11");
  assert.match(component, /from 'ogl'/);
  assert.match(component, /import '\.\/MicroSlats\.css'/);
  assert.match(component, /PIXEL_BUDGET = 4\.5e6/);
  assert.match(licence, /Copyright \(c\) 2026 David Haz/);
  assert.match(field, /#24dfbf/);
  assert.doesNotMatch(field, /#A855F7/);
});
