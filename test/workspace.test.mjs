import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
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
    if (entry.isDirectory()) await textFiles(fullPath, found);
    else if (/\.(md|html|mjs|json|mdc)$/.test(entry.name) && entry.name !== "workspace.test.mjs") found.push(fullPath);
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
  const html = stripStyle(await readFile(join(workspaceRoot, "workspace/index.html"), "utf8"));
  assert.doesNotMatch(html, /Good morning|Emma Collins|Murray|supercharge|AI-powered|!/);
  assert.match(html, /Not legal advice/);
  assert.match(html, /Damir Sokolovsky/);
  assert.match(html, /620163eedb3529d9cd23a3994ed8d287d06f760d/);
  assert.match(html, /https:\/\/github.com\/heydamir\/unslop/);
});

test("WB-T18 the unslop submodule stays on the reviewed commit", async () => {
  const pin = JSON.parse(await readFile(join(workspaceRoot, "integrations/unslop.pin.json"), "utf8"));
  const { stdout } = await run("git", ["-C", join(workspaceRoot, "integrations/unslop"), "rev-parse", "HEAD"]);
  assert.equal(stdout.trim(), pin.commit);
  assert.equal(pin.modified, false);
  assert.equal(pin.licence, "CC-BY-4.0");
});
