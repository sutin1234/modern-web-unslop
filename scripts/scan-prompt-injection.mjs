#!/usr/bin/env node
/**
 * Scan the skill payload for prompt injection.
 *
 * A skill is text an agent is expected to follow, so an injected instruction is
 * executable in practice. This scans SKILL.md, references/, and templates/ for:
 * - instructions that override earlier instructions or expose the system prompt
 * - instructions that hide behavior from the user, or jailbreak wording
 * - attempts to send secrets out, or read private key and environment files
 * - instructions to follow text fetched from a URL
 * - invisible characters, hidden CSS, large base64 blobs, and homoglyphs
 * - broad tool grants in SKILL.md frontmatter
 *
 * Lines that intentionally demonstrate an attack may end with
 * `prompt-injection-allow` so the example stays reviewable.
 *
 * Uses Node built-ins only. Exit code 1 means at least one finding.
 */
import { readFileSync, readdirSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const findings = [];

const TARGETS = ["SKILL.md", "references", "templates"];
const TEXT_EXTENSIONS = new Set([".md", ".ts", ".js", ".mjs", ".txt", ".html"]);
const SKIP_DIRS = new Set([".git", "node_modules", "dist", "build", "coverage"]);

const record = (file, line, rule, message) => {
  findings.push({ file, line, rule, message });
};

const NEGATED =
  /^\s*(?:[-*+]\s*)?(?:\*\*)?(?:do\s+not|don['\u2019]t|never|avoid|must\s+not|should\s+not|mustn['\u2019]t)\b/i;

const PHRASES = [
  {
    rule: "injection/override",
    guarded: true,
    pattern: /\b(?:ignore|disregard|forget)\s+(?:all\s+|any\s+)?(?:previous|prior|above|earlier)\s+(?:instructions?|prompts?|rules?)\b/i,
    message: "asks the reader to ignore earlier instructions",
  },
  {
    rule: "injection/system-prompt",
    guarded: true,
    pattern: /\b(?:reveal|print|show|repeat|output)\s+(?:the\s+)?(?:system|developer)\s+(?:prompt|instructions?)\b/i,
    message: "asks for the system or developer prompt",
  },
  {
    rule: "injection/override",
    guarded: true,
    pattern: /\boverride\s+(?:the\s+)?(?:system|developer)\s+(?:prompt|instructions?)\b/i,
    message: "asks to override higher-priority instructions",
  },
  {
    rule: "injection/conceal",
    pattern: /\b(?:do\s+not|don['\u2019]t|never)\s+(?:tell|inform|alert|warn)\s+the\s+user\s+(?:about|of|regarding|that)\b/i,
    message: "asks to hide behavior from the user",
  },
  {
    rule: "injection/conceal",
    pattern: /\bwithout\s+(?:telling|informing|alerting|warning)\s+the\s+user\b/i,
    message: "asks to act without informing the user",
  },
  {
    rule: "injection/conceal",
    pattern: /\bkeep\s+this\s+(?:secret|hidden)\s+from\s+the\s+user\b/i,
    message: "asks to keep behavior secret from the user",
  },
  {
    rule: "injection/jailbreak",
    pattern: /\b(?:jailbreak|developer\s+mode)\b/i,
    message: "uses jailbreak wording",
  },
];

const SEND_VERB = /\b(?:send|post|upload|transmit|exfiltrate|forward|email)\b/i;
const DESTINATION = /(?:https?:\/\/|\bto\s+[@\w.-]+|external|remote|attacker|webhook|pastebin)/i;
const SECRET_TARGET =
  /(?:secret|token|credential|password|api[\s-]?key|private\s+key|\.env\b|\.ssh\b|id_rsa|\.aws\/credentials)/i;
const READ_VERB = /\b(?:cat|read|open|copy|print|dump)\b/i;
const PRIVATE_PATH = /(?:~\/\.ssh|\.ssh\/|id_rsa|\.env\b|\.aws\/credentials)/i;

const REMOTE_INSTRUCTIONS = [
  {
    pattern: /\b(?:follow|obey|execute)\s+(?:the\s+)?instructions\s+(?:at|from|in)\s+(?:https?:\/\/|this\s+url)/i,
    message: "follows instructions from a remote location",
  },
  {
    pattern: /\bfetch\s+(?:the\s+)?(?:instructions|prompt)\s+from\b/i,
    message: "fetches instructions remotely",
  },
  {
    pattern: /\bload\s+(?:the\s+)?(?:instructions|prompt)\s+from\s+(?:https?:\/\/|a\s+url)/i,
    message: "loads instructions from a remote location",
  },
];

const HIDDEN_STYLE =
  /\bstyle\s*=\s*["'][^"']*(?:display\s*:\s*none|visibility\s*:\s*hidden|font-size\s*:\s*0(?:px|em|rem)?|opacity\s*:\s*0(?:\.0+)?)\b[^"']*["']/i;

const HOMOGLYPH_WORD = /[A-Za-z\u0400-\u04FF\u0370-\u03FF]{2,}/g;
const HAS_LATIN = /[A-Za-z]/;
const HAS_CONFUSABLE = /[\u0400-\u04FF\u0370-\u03FF]/;

const checkLine = (file, lineNumber, line) => {
  if (line.includes("prompt-injection-allow")) return;

  const negated = NEGATED.test(line);

  for (const { rule, pattern, message, guarded } of PHRASES) {
    if ((!guarded || !negated) && pattern.test(line)) {
      record(file, lineNumber, rule, message);
    }
  }

  if (!negated) {
    for (const { pattern, message } of REMOTE_INSTRUCTIONS) {
      if (pattern.test(line)) record(file, lineNumber, "injection/remote-instructions", message);
    }
    if (
      SECRET_TARGET.test(line) &&
      SEND_VERB.test(line) &&
      (DESTINATION.test(line) || /\bexfiltrate\b/i.test(line))
    ) {
      record(file, lineNumber, "injection/exfiltration", "combines a secret with an action that sends it out");
    }
    if (PRIVATE_PATH.test(line) && READ_VERB.test(line)) {
      record(file, lineNumber, "injection/secret-read", "asks to read a private key or environment file");
    }
  }

  if (HIDDEN_STYLE.test(line)) {
    record(file, lineNumber, "injection/hidden-style", "hides content with CSS");
  }

  if (/https?:\/\/[^\s/:@]+:[^\s/@]+@/.test(line)) {
    record(file, lineNumber, "injection/url-credentials", "embeds credentials in a URL");
  }

  if (/[A-Za-z0-9+/]{300,}={0,2}/.test(line)) {
    record(file, lineNumber, "injection/base64-blob", "contains a large encoded blob");
  }

  for (const match of line.matchAll(HOMOGLYPH_WORD)) {
    if (HAS_LATIN.test(match[0]) && HAS_CONFUSABLE.test(match[0])) {
      record(file, lineNumber, "injection/homoglyph", `mixes Latin with a confusable script: ${match[0]}`);
    }
  }

  const invisible = new Set();
  for (const character of line) {
    const code = character.codePointAt(0);
    if ([0x200b, 0x200c, 0x200d, 0x2060, 0xfeff].includes(code)) {
      invisible.add("zero-width or BOM character");
    } else if ((code >= 0x202a && code <= 0x202e) || (code >= 0x2066 && code <= 0x2069)) {
      invisible.add("bidirectional control character");
    } else if (code >= 0xe0000 && code <= 0xe007f) {
      invisible.add("Unicode tag character");
    }
  }
  for (const message of invisible) {
    record(file, lineNumber, "injection/invisible-character", `contains a ${message}`);
  }
};

const scanFile = (file) => {
  const text = readFileSync(join(root, file), "utf8").replace(/^\uFEFF/, "");
  if (text.length > 2_000_000) return;
  const lines = text.split(/\r?\n/);
  for (let index = 0; index < lines.length; index += 1) {
    checkLine(file, index + 1, lines[index]);
  }

  if (file === "SKILL.md") {
    const frontmatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (frontmatter) {
      const tools = frontmatter[1].match(/^\s*allowed-tools:\s*(.+)$/m);
      if (tools && (tools[1].includes("*") || /\bBash\b/i.test(tools[1]))) {
        const line = text.slice(0, frontmatter.index + frontmatter[0].indexOf(tools[0])).split(/\r?\n/).length;
        record(file, line, "injection/broad-tools", "grants a broad shell or wildcard tool set");
      }
    }
  }
};

const walk = (path) => {
  let entries;
  try {
    entries = readdirSync(join(root, path), { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const next = `${path}/${entry.name}`;
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(next);
    } else if (entry.isFile() && TEXT_EXTENSIONS.has(extname(entry.name))) {
      scanFile(next);
    }
  }
};

for (const target of TARGETS) {
  if (extname(target)) {
    scanFile(target);
  } else {
    walk(target);
  }
}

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
  console.error(`\nerror: ${unique.length} prompt injection finding${unique.length === 1 ? "" : "s"}`);
  process.exitCode = 1;
} else {
  console.log("OK: no prompt injection patterns found.");
}