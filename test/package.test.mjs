import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFileSync(join(root, file), "utf8");
const pkg = JSON.parse(read("package.json"));

const listFiles = (directory) =>
  readdirSync(join(root, directory), { withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.startsWith("."))
    .map((entry) => `${directory}/${entry.name}`)
    .sort();

let packed;

// Pack the exact publish artifact once, without running lifecycle scripts.
const pack = () => {
  if (packed) return packed;

  const output = execFileSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"], {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  const [info] = JSON.parse(output);
  packed = { info, paths: info.files.map((file) => file.path) };
  return packed;
};

test("package metadata is ready for a public release", () => {
  assert.equal(pkg.name, "modern-web-unslop");
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/, "version must be semver");
  assert.equal(pkg.publishConfig?.access, "public");
  assert.equal(pkg.license, "MIT");
});

test("published files include the skill and skip tooling", () => {
  const { paths } = pack();

  for (const required of [
    "SKILL.md",
    "README.md",
    "CHANGELOG.md",
    "LICENSE",
    "package.json",
    "references/svelte5.md",
    "templates/audit-report.md",
    "assets/logo.svg",
  ]) {
    assert.ok(paths.includes(required), `missing ${required} from the tarball`);
  }

  for (const path of paths) {
    assert.ok(!path.startsWith("scripts/"), `tooling leaked into the tarball: ${path}`);
    assert.ok(!path.startsWith("test/"), `tests leaked into the tarball: ${path}`);
    assert.ok(!path.startsWith(".github/"), `workflows leaked into the tarball: ${path}`);
  }
});

test("every reference and template ships with the package", () => {
  const { paths } = pack();

  for (const file of [...listFiles("references"), ...listFiles("templates")]) {
    assert.ok(paths.includes(file), `missing ${file} from the tarball`);
  }
});

test("README and CHANGELOG reference the package version", () => {
  const readme = read("README.md");
  const changelog = read("CHANGELOG.md");

  assert.ok(
    readme.includes(`modern-web-unslop@${pkg.version}`),
    `README npm pin does not point at ${pkg.version}`,
  );
  assert.ok(
    readme.includes(`v${pkg.version}`),
    `README tag pin does not point at v${pkg.version}`,
  );
  assert.match(
    changelog,
    new RegExp(`^## \\[${pkg.version.replaceAll(".", "\\.")}\\]`, "m"),
    `CHANGELOG has no section for ${pkg.version}`,
  );
});
