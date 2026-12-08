#!/usr/bin/env node
/**
 * Validate this skill repository before publishing.
 *
 * Checks:
 * - SKILL.md has YAML frontmatter with name and description.
 * - Every relative Markdown and image link resolves.
 * - README reference and template counts match the files on disk.
 * - Every reference and template is mentioned in README.
 * - "ต้องได้" counts in README match the actual counts.
 * - Reference files have a top-level title.
 * - No merge conflict markers remain.
 *
 * Uses Node built-ins only, so it works on a clean checkout with no install.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

const read = (file) => readFileSync(join(root, file), "utf8");

const listFiles = (directory) =>
  readdirSync(join(root, directory), { withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.startsWith("."))
    .map((entry) => entry.name)
    .sort();

const references = listFiles("references").filter((name) => name.endsWith(".md"));
const templates = listFiles("templates");
const markdownFiles = [
  "README.md",
  "SKILL.md",
  "CHANGELOG.md",
  ...references.map((name) => `references/${name}`),
  ...templates.filter((name) => name.endsWith(".md")).map((name) => `templates/${name}`),
];

// 1. Frontmatter
const skill = read("SKILL.md");
const frontmatter = skill.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
if (!frontmatter) {
  errors.push("SKILL.md: missing YAML frontmatter");
} else {
  const block = frontmatter[1];
  const name = block.match(/^name:\s*(.+)$/m)?.[1]?.trim();
  const description = block.match(/^description:\s*(.+)$/m)?.[1]?.trim();
  if (!name) errors.push('SKILL.md: frontmatter is missing "name"');
  if (!description) errors.push('SKILL.md: frontmatter is missing "description"');
  if (name && !/^[a-z0-9-]+$/.test(name)) {
    errors.push(`SKILL.md: skill name "${name}" must use lowercase letters and hyphens`);
  }
}

// 2. Relative links and image sources
const linkPattern = /\]\(([^)\s]+)\)/g;
const sourcePattern = /\b(?:src|srcset)="([^"]+)"/g;

for (const file of markdownFiles) {
  const text = read(file);
  const directory = dirname(file);
  const targets = new Set();

  for (const match of text.matchAll(linkPattern)) targets.add(match[1]);
  for (const match of text.matchAll(sourcePattern)) {
    for (const part of match[1].split(",")) {
      targets.add(part.trim().split(/\s+/)[0]);
    }
  }

  for (const target of targets) {
    if (!target || /^(https?:|mailto:|#)/.test(target)) continue;
    const [pathPart] = target.split("#");
    if (!pathPart) continue;
    const resolved = resolve(root, directory, decodeURIComponent(pathPart));
    if (!existsSync(resolved)) {
      errors.push(`${file}: broken relative link "${target}"`);
    }
  }
}

// 3. README counts and entries
const readme = read("README.md");
const refCount = readme.match(/References \((\d+) ไฟล์\)/);
const templateCount = readme.match(/Templates \((\d+) ไฟล์\)/);

if (!refCount) {
  errors.push("README.md: missing reference count heading");
} else if (Number(refCount[1]) !== references.length) {
  errors.push(`README.md: says ${refCount[1]} references, found ${references.length}`);
}

if (!templateCount) {
  errors.push("README.md: missing template count heading");
} else if (Number(templateCount[1]) !== templates.length) {
  errors.push(`README.md: says ${templateCount[1]} templates, found ${templates.length}`);
}

for (const file of [
  ...references.map((name) => `references/${name}`),
  ...templates.map((name) => `templates/${name}`),
]) {
  if (!readme.includes(file)) errors.push(`README.md: missing entry for "${file}"`);
}

const expectedCounts = [...readme.matchAll(/^\s*#\s*ต้องได้\s*(\d+)/gm)].map((match) =>
  Number(match[1]),
);
const actualCounts = [references.length, templates.length];
if (expectedCounts.length > 0 && expectedCounts.join(",") !== actualCounts.join(",")) {
  errors.push(
    `README.md: "ต้องได้" counts [${expectedCounts.join(", ")}] do not match [${actualCounts.join(", ")}]`,
  );
}

// 4. Reference titles
for (const file of references) {
  const text = read(`references/${file}`);
  if (!/^# \S/m.test(text)) errors.push(`references/${file}: missing top-level title`);
}

// 5. Conflict markers
for (const file of markdownFiles) {
  const text = read(file);
  if (/^(<{7}|={7}|>{7})/m.test(text)) {
    errors.push(`${file}: contains merge conflict markers`);
  }
}

if (errors.length > 0) {
  for (const error of errors) console.error(`error: ${error}`);
  process.exit(1);
}

console.log(
  `OK: ${references.length} references, ${templates.length} templates, ` +
    `${markdownFiles.length} Markdown files, links and counts valid.`,
);