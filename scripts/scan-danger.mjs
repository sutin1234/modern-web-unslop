#!/usr/bin/env node
/**
 * Scan this skill repository for content that is dangerous to ship.
 *
 * A skill is a set of instructions an agent may follow, so the risk is not only
 * in executable code. This scans:
 * - committed secrets in text files
 * - workflow triggers, permissions, action pinning, and shell injection
 * - dangerous commands in scripts and Markdown code blocks
 * - script primitives that commonly hide command execution
 *
 * Uses Node built-ins only. Exit code 1 means at least one finding.
 */
import { readFileSync, readdirSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const findings = [];

const SKIP_DIRS = new Set([
  ".git",
  "node_modules",
  "dist",
  "build",
  ".next",
  ".svelte-kit",
  "coverage",
  "vendor",
]);

const TEXT_EXTENSIONS = new Set([
  ".md",
  ".mjs",
  ".js",
  ".cjs",
  ".ts",
  ".tsx",
  ".jsx",
  ".yml",
  ".yaml",
  ".json",
  ".html",
  ".css",
  ".svg",
]);

const SECRET_PATTERNS = [
  { rule: "secret/aws-access-key", pattern: /AKIA[0-9A-Z]{16}/g },
  { rule: "secret/github-token", pattern: /gh[pousr]_[A-Za-z0-9]{36,}/g },
  { rule: "secret/github-fine-grained", pattern: /github_pat_[A-Za-z0-9_]{22,}/g },
  { rule: "secret/private-key", pattern: /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/g },
  { rule: "secret/slack-token", pattern: /xox[baprs]-[A-Za-z0-9-]{10,}/g },
  { rule: "secret/google-api-key", pattern: /AIza[0-9A-Za-z_-]{35}/g },
];

const RM_TARGETS = new Set([
  "/",
  "/*",
  "~",
  "~/",
  "$HOME",
  "$HOME/",
  "${HOME}",
  "${HOME}/",
  "*",
  ".",
  "..",
]);

const record = (file, line, rule, message) => {
  findings.push({ file, line, rule, message });
};

const stripQuotes = (value) =>
  value.replace(/^[`"']+/, "").replace(/[`"')]+$/, "");

const checkCommand = (file, lineNumber, text) => {
  if (text.includes("danger-allow")) return;

  if (/\b(?:curl|wget)\b[^\n|]*\|\s*(?:sudo\s+)?(?:ba|z|k|da)?sh\b/.test(text)) {
    record(file, lineNumber, "command/pipe-to-shell", "pipes a download directly into a shell");
  }

  if (/NODE_TLS_REJECT_UNAUTHORIZED\s*=\s*["']?0/.test(text)) {
    record(file, lineNumber, "command/tls-disabled", "disables TLS certificate verification");
  }

  if (/\bcurl\b[^\n]*(?:^|\s)-k(?:\s|$)/.test(text) || /\bcurl\b[^\n]*--insecure\b/.test(text)) {
    record(file, lineNumber, "command/insecure-tls", "runs curl without certificate verification");
  }

  for (const match of text.matchAll(/\brm\s+((?:-[A-Za-z]+\s+)+)([^\s;&|]+)/g)) {
    const flags = match[1];
    const target = stripQuotes(match[2]);
    const recursive = flags.includes("r");
    const force = flags.includes("f");
    if (recursive && force && RM_TARGETS.has(target)) {
      record(file, lineNumber, "command/destructive-rm", `removes a broad path (${target})`);
    }
  }

  if (/\bchmod\s+(?:-R\s+)?777\b/.test(text)) {
    record(file, lineNumber, "command/world-writable", "makes a path world-writable");
  }

  if (/\bgit\s+push\b[^\n]*(?:--force(?!-with-lease)|-f(?:\s|$))/.test(text)) {
    record(file, lineNumber, "command/force-push", "force-pushes without --force-with-lease");
  }
};

const scanMarkdown = (file, lines) => {
  let inFence = false;
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) checkCommand(file, index + 1, line);
  }
};

const scanScript = (file, text, lines) => {
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (line.includes("danger-allow")) continue;

    if (/\beval\s*\(/.test(line)) {
      record(file, index + 1, "script/eval", "evaluates a string as code");
    }
    if (/\bnew\s+Function\s*\(/.test(line)) {
      record(file, index + 1, "script/new-function", "builds code from a string");
    }
    if (/\b(?:exec|execSync|spawn|spawnSync)\s*\(\s*`/.test(line)) {
      record(file, index + 1, "script/shell-interpolation", "runs a shell command built from a template literal");
    }
    checkCommand(file, index + 1, line);
  }

  const match = text.match(/\b(?:exec|execSync|spawn|spawnSync)\s*\(\s*`/);
  if (match && text.includes("child_process") && !text.includes("danger-allow")) {
    const line = text.slice(0, match.index).split(/\r?\n/).length;
    record(file, line, "script/shell-interpolation", "combines child_process with a template literal command");
  }
};

const scanWorkflow = (file, lines) => {
  let runIndent = -1;
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const trimmed = line.trim();
    const indent = line.match(/^ */)[0].length;

    if (runIndent >= 0 && trimmed !== "" && indent <= runIndent) {
      runIndent = -1;
    }

    if (runIndent >= 0) {
      for (const match of line.matchAll(/\$\{\{\s*([^}]+?)\s*\}\}/g)) {
        const expression = match[1];
        if (/github\.event|github\.head_ref|github\.ref_name|inputs\./.test(expression)) {
          record(file, index + 1, "workflow/template-injection", `untrusted value in run: ${expression}`);
        }
      }
      checkCommand(file, index + 1, line);
    }

    if (/^\s*pull_request_target\s*:/.test(line)) {
      record(file, index + 1, "workflow/pull-request-target", "runs with write access to the base repository");
    }
    if (/^\s*permissions\s*:\s*write-all\s*$/.test(line)) {
      record(file, index + 1, "workflow/write-all", "grants write access to every scope");
    }

    const uses = line.match(/^\s*(?:-\s*)?uses:\s*([^\s#]+)/);
    if (uses) {
      const value = uses[1];
      if (!value.startsWith("./") && !value.startsWith("docker://")) {
        const ref = value.includes("@") ? value.slice(value.lastIndexOf("@") + 1) : "";
        if (!/^[0-9a-f]{40}$/.test(ref)) {
          record(file, index + 1, "workflow/unpinned-action", `action is not pinned to a full commit SHA: ${value}`);
        }
      }
    }

    const run = line.match(/^\s*(?:-\s*)?run:\s*(.*)$/);
    if (run) {
      const value = run[1].trim();
      if (value === "" || /^[|>][+-]?$/.test(value)) {
        runIndent = indent;
      } else {
        checkCommand(file, index + 1, line);
      }
    }
  }
};

const scanFile = (file) => {
  const text = readFileSync(join(root, file), "utf8");
  if (text.length > 2_000_000) return;
  const lines = text.split(/\r?\n/);

  for (const { rule, pattern } of SECRET_PATTERNS) {
    for (const match of text.matchAll(pattern)) {
      const line = text.slice(0, match.index).split(/\r?\n/).length;
      if (lines[line - 1]?.includes("danger-allow")) continue;
      record(file, line, rule, "looks like a committed secret");
    }
  }

  const extension = extname(file);
  if (extension === ".md") scanMarkdown(file, lines);
  if (
    [".mjs", ".js", ".cjs", ".ts", ".tsx", ".jsx"].includes(extension) &&
    (file.startsWith("scripts/") || file.startsWith("templates/"))
  ) {
    scanScript(file, text, lines);
  }
  if (file.startsWith(".github/workflows/") && [".yml", ".yaml"].includes(extension)) {
    scanWorkflow(file, lines);
  }
};

const walk = (directory) => {
  for (const entry of readdirSync(join(root, directory), { withFileTypes: true })) {
    const path = directory ? `${directory}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(path);
    } else if (entry.isFile() && TEXT_EXTENSIONS.has(extname(entry.name))) {
      scanFile(path);
    }
  }
};

walk("");

findings.sort((a, b) =>
  a.file.localeCompare(b.file) || a.line - b.line || a.rule.localeCompare(b.rule),
);

const unique = [];
const seen = new Set();
for (const finding of findings) {
  const key = `${finding.file}:${finding.line}:${finding.rule}`;
  if (seen.has(key)) continue;
  seen.add(key);
  unique.push(finding);
}

for (const finding of unique) {
  console.error(`${finding.file}:${finding.line}: [${finding.rule}] ${finding.message}`);
}

if (unique.length > 0) {
  console.error(`\nerror: ${unique.length} dangerous finding${unique.length === 1 ? "" : "s"}`);
  process.exitCode = 1;
} else {
  console.log("OK: no dangerous content found.");
}
