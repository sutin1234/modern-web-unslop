#!/usr/bin/env node
/**
 * Cut a release: bump package.json, refresh CHANGELOG.md and README.md,
 * commit, tag, and push.
 *
 * Usage:
 *   npm run release -- patch
 *   npm run release -- minor --dry-run
 *   npm run release -- 1.2.3 --no-push
 *
 * Options:
 *   --dry-run       Print the plan without changing anything.
 *   --no-push       Commit and tag locally, skip git push.
 *   --allow-dirty   Skip the clean working tree check.
 *   --no-changelog  Do not regenerate the changelog section.
 *
 * Uses Node built-ins only, so it works on a clean checkout with no install.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const flags = new Set(args.filter((arg) => arg.startsWith("--")));
const bump = args.find((arg) => !arg.startsWith("--"));

const dryRun = flags.has("--dry-run");
const allowDirty = flags.has("--allow-dirty");
const push = !flags.has("--no-push");
const changelog = !flags.has("--no-changelog");

const run = (command, commandArgs = [], options = {}) => {
  if (dryRun) {
    console.log(`  $ ${command} ${commandArgs.join(" ")}`.trimEnd());
    return "";
  }
  const result = execFileSync(command, commandArgs, {
    cwd: root,
    encoding: "utf8",
    stdio: options.stdio,
  });
  // Commands with inherited stdio return null instead of captured output.
  return typeof result === "string" ? result.trim() : "";
};

const fail = (message) => {
  console.error(`release: ${message}`);
  process.exit(1);
};

// Read-only checks run even in dry-run mode.
const query = (command, commandArgs) =>
  execFileSync(command, commandArgs, {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();

if (!bump) fail("missing version. Usage: npm run release -- <major|minor|patch|x.y.z>");

const packagePath = join(root, "package.json");
const pkg = JSON.parse(readFileSync(packagePath, "utf8"));
const [major, minor, patch] = pkg.version.split(".").map(Number);

const nextVersion =
  bump === "major" ? `${major + 1}.0.0`
  : bump === "minor" ? `${major}.${minor + 1}.0`
  : bump === "patch" ? `${major}.${minor}.${patch + 1}`
  : bump;

if (!/^\d+\.\d+\.\d+$/.test(nextVersion)) fail(`invalid target "${bump}" (expected major, minor, patch, or x.y.z)`);

const tag = `v${nextVersion}`;
console.log(`release: ${pkg.version} -> ${nextVersion}${dryRun ? " (dry run)" : ""}`);

// 1. Preconditions
try {
  query("git", ["rev-parse", "--is-inside-work-tree"]);
} catch {
  fail("not a git repository");
}

const status = query("git", ["status", "--porcelain"]);
if (status && !allowDirty) fail("working tree is dirty. Commit or stash first, or pass --allow-dirty.");

if (query("git", ["tag", "--list", tag])) fail(`tag ${tag} already exists`);

const branch = query("git", ["rev-parse", "--abbrev-ref", "HEAD"]);
if (branch !== "main") console.warn(`release: warning: releasing from "${branch}", not "main"`);

// 2. Validate the skill before touching files
run("node", ["scripts/check-skill.mjs"], { stdio: "inherit" });

// 3. Write the new version
if (dryRun) {
  console.log(`  would set package.json version to ${nextVersion}`);
} else {
  pkg.version = nextVersion;
  writeFileSync(packagePath, `${JSON.stringify(pkg, null, 2)}\n`);
}

// 4. Refresh changelog and README
if (changelog) run("node", ["scripts/update-changelog.mjs", nextVersion], { stdio: "inherit" });
run("node", ["scripts/update-readme.mjs", "--version", nextVersion], { stdio: "inherit" });

// 5. Re-validate after generated edits
run("node", ["scripts/check-skill.mjs"], { stdio: "inherit" });

// 6. Commit and tag
run("git", ["add", "package.json", "CHANGELOG.md", "README.md"]);
run("git", ["commit", "-m", `Release ${tag}`]);
run("git", ["tag", "-a", tag, "-m", tag]);

// 7. Push
if (push) {
  run("git", ["push", "origin", "HEAD"]);
  run("git", ["push", "origin", tag]);
} else {
  console.log(`release: skipped push. Run: git push origin HEAD && git push origin ${tag}`);
}

console.log(
  `release: ${dryRun ? "planned" : "created"} ${tag}. Next: npm run publish:npm`,
);
