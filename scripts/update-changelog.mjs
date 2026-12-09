#!/usr/bin/env node
/**
 * Update CHANGELOG.md from commits since the last release tag.
 *
 * Commits are grouped into Keep a Changelog headings:
 * feat -> Added, fix -> Fixed, perf/refactor/docs/revert -> Changed,
 * chore/ci/build/test/style -> skipped (counts reported).
 *
 * Usage:
 *   node scripts/update-changelog.mjs                    # version from package.json
 *   node scripts/update-changelog.mjs 1.2.3 --since v1.2.2
 *   node scripts/update-changelog.mjs --dry-run          # print, do not write
 *
 * If the version section already exists, manual prose is preserved and only
 * missing bullets are appended. Use --force to regenerate the whole section.
 *
 * Uses Node built-ins only, so it works on a clean checkout with no install.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);

const readArg = (name) => {
  const index = args.indexOf(name);
  return index === -1 ? undefined : args[index + 1];
};

const readFlag = (name) => args.includes(name);
const positional = args.filter((arg, index) => !arg.startsWith("--") && !args[index - 1]?.startsWith("--"));
const dryRun = readFlag("--dry-run");
const force = readFlag("--force");
const date = readArg("--date") ?? new Date().toISOString().slice(0, 10);

const git = (gitArgs) => execFileSync("git", gitArgs, { cwd: root, encoding: "utf8" }).trim();

const lastTag = () => {
  try {
    return git(["describe", "--tags", "--abbrev=0"]);
  } catch {
    return undefined;
  }
};

const version =
  positional[0] ?? JSON.parse(readFileSync(join(root, "package.json"), "utf8")).version;
const since = readArg("--since") ?? lastTag();

if (!/^\d+\.\d+\.\d+$/.test(version)) {
  console.error(`update-changelog: invalid version "${version}" (expected x.y.z)`);
  process.exit(1);
}

const range = since ? `${since}..HEAD` : "HEAD";
let subjects = [];
try {
  subjects = git(["log", "--no-merges", "--format=%s", range]).split("\n").filter(Boolean);
} catch {
  console.error(`update-changelog: could not read commits for ${range}`);
  process.exit(1);
}

const HEADINGS = ["Added", "Changed", "Deprecated", "Removed", "Fixed", "Security"];
const NOISE = new Set(["chore", "ci", "build", "test", "style", "deps", "release"]);
const groups = new Map();

const classify = (type, subject) => {
  if (type === "feat") return "Added";
  if (type === "fix") return "Fixed";
  if (type === "remove") return "Removed";
  if (type === "deprecate") return "Deprecated";
  if (/security|vulnerab|cve/i.test(subject)) return "Security";
  return "Changed";
};

let skipped = 0;
for (const subject of subjects) {
  const parsed = subject.match(/^(\w+)(?:\(([^)]+)\))?!?:\s*(.+)$/);
  const type = parsed ? parsed[1].toLowerCase() : "other";
  if (parsed && NOISE.has(type)) {
    skipped += 1;
    continue;
  }
  const scope = parsed?.[2];
  const text = parsed ? parsed[3] : subject;
  const bullet = `- ${scope ? `**${scope}:** ` : ""}${text.charAt(0).toUpperCase()}${text.slice(1)}`;
  const heading = classify(type, text);
  if (!groups.has(heading)) groups.set(heading, []);
  groups.get(heading).push(bullet);
}

const generated = HEADINGS.filter((heading) => groups.has(heading))
  .map((heading) => `### ${heading}\n\n${groups.get(heading).join("\n")}`)
  .join("\n\n");

const file = join(root, "CHANGELOG.md");
const original = readFileSync(file, "utf8");
const header = `## [${version}] - ${date}`;

const sectionStart = original.search(/^## \[/m);

// Append bullets to the end of an existing heading block so mixed sections
// keep their order.
const mergeBullets = (section, missing) => {
  const lines = section.split("\n");
  for (const group of missing) {
    const headingIndex = lines.findIndex((line) => line === `### ${group.heading}`);
    if (headingIndex === -1) {
      lines.push("", `### ${group.heading}`, "", ...group.bullets);
      continue;
    }
    let insertAt = headingIndex + 1;
    for (let index = headingIndex + 1; index < lines.length; index += 1) {
      if (lines[index].startsWith("### ")) break;
      if (lines[index].trim() !== "") insertAt = index + 1;
    }
    lines.splice(insertAt, 0, ...group.bullets);
  }
  return lines.join("\n");
};

let next;

if (sectionStart === -1) {
  next = `${original.trimEnd()}\n\n${header}\n\n${generated}\n`;
} else {
  const before = original.slice(0, sectionStart);
  const rest = original.slice(sectionStart);
  const nextHeading = rest.slice(1).search(/^## \[/m);
  const existingSection = nextHeading === -1 ? rest : rest.slice(0, nextHeading + 1);
  const remainder = nextHeading === -1 ? "" : rest.slice(nextHeading + 1);
  const existingHeading = existingSection.match(/^## \[[^\]]+\][^\n]*/m)?.[0] ?? "";

  if (existingHeading.startsWith(`## [${version}]`) && !force) {
    const existingBullets = new Set(
      existingSection
        .split("\n")
        .filter((line) => line.startsWith("- "))
        .map((line) => line.trim()),
    );
    const missing = HEADINGS.filter((heading) => groups.has(heading))
      .map((heading) => ({
        heading,
        bullets: groups.get(heading).filter((bullet) => !existingBullets.has(bullet)),
      }))
      .filter((group) => group.bullets.length > 0);

    if (missing.length === 0) {
      console.log(`update-changelog: v${version} already covers ${range}; nothing to add`);
      process.exit(0);
    }

    const merged = `${mergeBullets(existingSection.trimEnd(), missing)}\n\n`;
    next = `${before}${merged}${remainder}`;
  } else {
    next = `${before}${header}\n\n${generated}\n\n${rest}`;
  }
}

if (next === original) {
  console.log(`update-changelog: no changes for v${version}`);
  process.exit(0);
}

if (dryRun) {
  const start = next.search(/^## \[/m);
  const end = next.slice(start + 1).search(/^## \[/m);
  console.log(next.slice(start, end === -1 ? undefined : start + end + 1));
  console.log(`update-changelog: dry run for v${version} (${range}, ${skipped} commit(s) skipped)`);
  process.exit(0);
}

writeFileSync(file, next);
console.log(`update-changelog: wrote v${version} from ${range} (${subjects.length} commit(s), ${skipped} skipped)`);
