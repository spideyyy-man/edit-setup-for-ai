import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ignored = new Set([".git", "node_modules", ".venv", "dist", "build"]);
const errors = [];
const warnings = [];
const allFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else allFiles.push(full);
  }
}

walk(root);
const relative = (file) => path.relative(root, file).replaceAll("\\", "/");

const jsonFiles = allFiles.filter((f) => f.endsWith(".json"));
const schemas = [];
for (const file of jsonFiles) {
  try {
    const data = JSON.parse(fs.readFileSync(file, "utf8"));
    if (file.includes("/schemas/") || file.includes("\\schemas\\")) {
      if (file.endsWith(".schema.json")) {
        if (data.$schema !== "https://json-schema.org/draft/2020-12/schema") errors.push(`Wrong/missing JSON Schema draft: ${relative(file)}`);
        if (!data.$id || !data.title || !data.type) errors.push(`Schema missing $id/title/type: ${relative(file)}`);
        schemas.push({ file, id: data.$id });
      }
    }
  } catch (error) {
    errors.push(`Invalid JSON ${relative(file)}: ${error.message}`);
  }
}
const ids = new Map();
for (const schema of schemas) {
  if (ids.has(schema.id)) errors.push(`Duplicate schema $id: ${schema.id}`);
  ids.set(schema.id, schema.file);
}

const markdown = allFiles.filter((f) => f.endsWith(".md"));
let linkCount = 0;
for (const file of markdown) {
  const content = fs.readFileSync(file, "utf8");
  const re = /\[[^\]]*\]\(([^)]+)\)/g;
  for (const match of content.matchAll(re)) {
    let target = match[1].trim().replace(/^<|>$/g, "");
    if (!target || /^(https?:|mailto:|#)/i.test(target)) continue;
    target = target.split("#")[0].split("?")[0];
    if (!target) continue;
    try { target = decodeURIComponent(target); } catch {}
    const resolved = path.resolve(path.dirname(file), target);
    linkCount++;
    if (!fs.existsSync(resolved)) errors.push(`Broken local link in ${relative(file)} -> ${target}`);
  }
}

const required = [
  "README.md",
  "00-governance/ROADMAP.md",
  "01-production-workflows/MASTER-PIPELINE.md",
  "02-video-creation/PROMPT-TO-VIDEO-PLAYBOOK.md",
  "03-animation-motion/ANIMATION-PIPELINE.md",
  "01-production-workflows/HYBRID-PRODUCTION-PLAYBOOK.md",
  "04-editing-postproduction/EDITING-PIPELINE.md",
  "08-agent-integration/EDIT-EDIT2-INTEGRATION.md",
  "09-quality-control/QC-STANDARDS.md",
  "skills/SKILL-INDEX.md"
];
for (const rel of required) if (!fs.existsSync(path.join(root, rel))) errors.push(`Missing required file: ${rel}`);

console.log(`Repository: ${root}`);
console.log(`Files: ${allFiles.length} | Markdown: ${markdown.length} | JSON: ${jsonFiles.length} | Schemas: ${schemas.length} | Local links: ${linkCount}`);
for (const warning of warnings) console.warn("WARN", warning);
if (errors.length) {
  for (const error of errors) console.error("FAIL", error);
  console.error(`Validation failed: ${errors.length} error(s)`);
  process.exit(1);
}
console.log("PASS: JSON syntax, schema headers/IDs, local Markdown links and required structure");
