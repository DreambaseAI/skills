import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));
for (const path of ["plugin.json", "mcp.json", ".mcp.json", ".claude-plugin", ".codex-plugin", ".cursor-plugin", ".agents/plugins"]) {
  assert.ok(!existsSync(join(root, path)), `Product integration packaging belongs outside this community library: ${path}`);
}
const baseline = readJson("store/main-skills.json");
const skills = readdirSync(join(root, "skills"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && existsSync(join(root, "skills", entry.name, "SKILL.md")))
  .map((entry) => entry.name);
// Skill indexes treat any SKILL.md (in any case) as a published skill, so only a skill's own top-level file may carry that name.
const skillFiles = readdirSync(join(root, "skills"), { recursive: true })
  .filter((path) => path.split(/[\\/]/).pop().toLowerCase() === "skill.md")
  .map((path) => relative(root, join(root, "skills", path)));
for (const path of skillFiles) {
  assert.match(path, /^skills[\\/][^\\/]+[\\/]SKILL\.md$/, `Only a skill's top-level SKILL.md may use that name; rename templates (e.g. SKILL.md.template): ${path}`);
}
for (const name of baseline) assert.ok(skills.includes(name), `Missing preserved library skill ${name}`);
console.log(`Validated ${skills.length} community skills.`);
