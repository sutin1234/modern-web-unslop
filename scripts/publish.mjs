#!/usr/bin/env node
/**
 * Publish the package to the npm registry with preflight checks.
 *
 * Checks:
 * - package.json version and CHANGELOG section exist.
 * - The matching git tag exists (release first).
 * - check-skill passes.
 * - npm authentication is available.
 *
 * Usage:
 *   npm run publish:npm
 *   npm run publish:npm -- --dry-run
 *   npm run publish:npm -- --otp 123456
 *   npm run publish:npm -- --tag next --allow-untagged
 *
 * Uses Node built-ins only, so it works on a clean checkout with no install.
 */
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);

const readArg = (name) => {
  const index = args.indexOf(name);
  return index === -1 ? undefined : args[index + 1];
};

const flags = new Set(args.filter((arg) => arg.startsWith("--")));
const dryRun = flags.has("--dry-run");
const allowUntagged = flags.has("--allow-untagged");
const otp = readArg("--otp");
const distTag = readArg("--tag");

const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const tag = `v${pkg.version}`;

const fail = (message) => {
  console.error(`publish: ${message}`);
  process.exit(1);
};

const changelog = readFileSync(join(root, "CHANGELOG.md"), "utf8");
const section = changelog.match(new RegExp(`^## \\[${pkg.version.replaceAll(".", "\\.")}\\][^\\n]*`, "m"));

if (!section) fail(`CHANGELOG.md has no section for ${pkg.version}. Run \`npm run changelog\`.`);
if (/pending/i.test(section[0])) {
  console.warn(`publish: warning: CHANGELOG marks ${pkg.version} as pending`);
}

try {
  execFileSync("git", ["rev-parse", "--verify", tag], { cwd: root, stdio: "pipe" });
} catch {
  if (!allowUntagged) fail(`git tag ${tag} is missing. Run \`npm run release\` first, or pass --allow-untagged.`);
  console.warn(`publish: warning: publishing without git tag ${tag}`);
}

try {
  const status = execFileSync("git", ["status", "--porcelain"], { cwd: root, encoding: "utf8" }).trim();
  if (status) console.warn("publish: warning: working tree has uncommitted changes");
} catch {
  // Not a git checkout; the tag check above already covers the common case.
}

execFileSync("node", ["scripts/check-skill.mjs"], { cwd: root, stdio: "inherit" });

if (!dryRun) {
  try {
    const user = execFileSync("npm", ["whoami"], { cwd: root, encoding: "utf8" }).trim();
    console.log(`publish: authenticated as ${user}`);
  } catch {
    fail("not logged in to npm. Run \`npm login\` (or set NODE_AUTH_TOKEN) first.");
  }
}

const publishArgs = ["publish", "--access", "public"];
if (dryRun) publishArgs.push("--dry-run");
if (otp) publishArgs.push("--otp", otp);
if (distTag) publishArgs.push("--tag", distTag);

console.log(`publish: ${pkg.name}@${pkg.version} -> npm${dryRun ? " (dry run)" : ""}`);
const result = spawnSync("npm", publishArgs, { cwd: root, stdio: "inherit" });

if (result.status !== 0) {
  fail(`npm publish exited with code ${result.status ?? "unknown"}`);
}

if (!dryRun) {
  console.log(`publish: published ${pkg.name}@${pkg.version}`);
  console.log("publish: next steps");
  console.log(`  - push the tag if not pushed yet: git push origin ${tag}`);
  console.log(`  - verify: npm view ${pkg.name} version`);
  console.log("  - remove any \"staged/pending\" note from README and commit it");
}
