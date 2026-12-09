#!/usr/bin/env node
/**
 * Sync derived facts in README.md with the repository.
 *
 * Updates:
 * - Reference and template counts (tree comment and section headings).
 * - Version pins in install, tag, and npm examples.
 *
 * Pins use the latest git tag; the npm example uses package.json. Pass
 * --version before the tag exists (scripts/release.mjs does this).
 *
 * Usage:
 *   node scripts/update-readme.mjs                 # write from latest tag + package.json
 *   node scripts/update-readme.mjs --version 1.2.3 # pin an explicit version
 *   node scripts/update-readme.mjs --check         # exit 1 if README is stale
 *
 * Uses Node built-ins only, so it works on a clean checkout with no install.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);

const readArg = (name) => {
  const index = args.indexOf(name);
  return index === -1 ? undefined : args[index + 1];
};

const check = args.includes("--check");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const npmVersion = pkg.version;

const latestTag = () => {
  try {
    const tag = execFileSync("git", ["describe", "--tags", "--abbrev=0"], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return tag.replace(/^v/, "");
  } catch {
    return npmVersion;
  }
};

// Pins point at the latest release tag by default; --version is passed by
// scripts/release.mjs before the tag exists.
const version = readArg("--version") ?? latestTag();

for (const value of [version, npmVersion]) {
  if (!/^\d+\.\d+\.\d+$/.test(value)) {
    console.error(`update-readme: invalid version "${value}" (expected x.y.z)`);
    process.exit(1);
  }
}

const read = (file) => readFileSync(join(root, file), "utf8");

const countFiles = (directory, filter = () => true) => {
  if (!existsSync(join(root, directory))) return 0;
  return readdirSync(join(root, directory), { withFileTypes: true }).filter(
    (entry) => entry.isFile() && !entry.name.startsWith(".") && filter(entry.name),
  ).length;
};

const references = countFiles("references", (name) => name.endsWith(".md"));
const templates = countFiles("templates");
const original = read("README.md");
let next = original;
const changes = [];

const replace = (label, pattern, replacement) => {
  const matches = next.match(pattern);
  if (!matches) return;
  const updated = next.replace(pattern, replacement);
  if (updated !== next) changes.push(`${label} (${matches.length}x)`);
  next = updated;
};

// Counts
replace("reference count in tree", /เอกสารเชิงลึก \d+ หัวข้อ/g, `เอกสารเชิงลึก ${references} หัวข้อ`);
replace("references heading", /### References \(\d+ ไฟล์\)/g, `### References (${references} ไฟล์)`);
replace("templates heading", /### Templates \(\d+ ไฟล์\)/g, `### Templates (${templates} ไฟล์)`);

// Release pins use the tag version; the npm example tracks package.json.
// Leave unrelated tool versions (for example npx skills@1.10.1) alone.
replace("tag statement", /`v\d+\.\d+\.\d+` ขึ้นไป/g, `\`v${version}\` ขึ้นไป`);
replace("npx pin", /modern-web-unslop@v\d+\.\d+\.\d+/g, `modern-web-unslop@v${version}`);
replace("git checkout pin", /git checkout v\d+\.\d+\.\d+/g, `git checkout v${version}`);
replace("npm install pin", /modern-web-unslop@\d+\.\d+\.\d+/g, `modern-web-unslop@${npmVersion}`);
replace("package status version", /แพ็กเกจ `\d+\.\d+\.\d+`/g, `แพ็กเกจ \`${npmVersion}\``);

if (next === original) {
  console.log(`update-readme: README.md is current (v${version}, ${references} references, ${templates} templates)`);
  process.exit(0);
}

if (check) {
  console.error("update-readme: README.md is stale. Run `npm run readme`.");
  for (const change of changes) console.error(`  - ${change}`);
  process.exit(1);
}

writeFileSync(join(root, "README.md"), next);
console.log(`update-readme: updated README.md to v${version} (${references} references, ${templates} templates)`);
for (const change of changes) console.log(`  - ${change}`);
