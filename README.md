<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-banner-dark.svg">
    <img src="assets/logo-banner.svg" alt="Modern Web Unslop" width="720">
  </picture>
</p>

<h1 align="center">Modern Web Unslop</h1>

<p align="center">
  <a href="https://github.com/sutin1234/modern-web-unslop/actions/workflows/validate-skill.yml">
    <img src="https://github.com/sutin1234/modern-web-unslop/actions/workflows/validate-skill.yml/badge.svg" alt="Validate skill">
  </a>
  <a href="https://github.com/sutin1234/modern-web-unslop/actions/workflows/security-scan.yml">
    <img src="https://github.com/sutin1234/modern-web-unslop/actions/workflows/security-scan.yml/badge.svg" alt="Security scan">
  </a>
  <a href="https://github.com/sutin1234/modern-web-unslop/actions/workflows/prompt-injection-scan.yml">
    <img src="https://github.com/sutin1234/modern-web-unslop/actions/workflows/prompt-injection-scan.yml/badge.svg" alt="Prompt injection scan">
  </a>
</p>

<p align="center">Skill สำหรับ agent ที่ช่วยให้งานเว็บสมัยใหม่ <strong>ถูกต้อง เข้าใจง่าย เข้าถึงได้ และไม่ over-engineer</strong><br>
โดยเฉพาะโปรเจกต์ที่ใช้ Svelte 5, SvelteKit, React, Next.js, SolidJS, Vue, Angular, AnalogJS,<br>
TypeScript, Bun, modern CSS และ browser platform APIs</p>

<p align="center">แนวคิดหลัก: จำนวนโค้ดที่มากขึ้น, abstraction ที่มากขึ้น, dependency ที่มากขึ้น<br>
หรือ decoration ที่มากขึ้น <strong>ไม่เท่ากับงานที่ดีขึ้น</strong></p>

- **ไม่ใช่ framework** — เป็นชุดคำสั่งและเอกสารให้ agent ใช้ตัดสินใจ
- **ไม่ต้องติดตั้ง dependency** — เป็น Markdown ล้วน
- **โหลดแบบ progressive** — `SKILL.md` เป็นแกน แล้วเปิด reference เฉพาะที่เกี่ยวข้อง
- **ยึดความจริง** — ห้ามอ้างว่า test/build/lint ผ่านถ้าไม่ได้รัน

---

## สารบัญ

1. [สิ่งที่ต้องมีก่อนติดตั้ง](#1-สิ่งที่ต้องมีก่อนติดตั้ง)
2. [Quick start](#2-quick-start)
3. [Skill นี้มีอะไรบ้าง](#3-skill-นี้มีอะไรบ้าง)
4. [Workflow](#4-workflow)
5. [วิธีติดตั้ง](#5-วิธีติดตั้ง)
6. [ตรวจสอบว่าติดตั้งสำเร็จ](#6-ตรวจสอบว่าติดตั้งสำเร็จ)
7. [การเรียกใช้](#7-การเรียกใช้)
8. [ตัวอย่างการใช้งานแต่ละ use case](#8-ตัวอย่างการใช้งานแต่ละ-use-case)
9. [การใช้ templates](#9-การใช้-templates)
10. [Prompt ที่ควรหลีกเลี่ยง](#10-prompt-ที่ควรหลีกเลี่ยง)
11. [หลักการสำคัญ](#11-หลักการสำคัญ)
12. [ความเข้ากันได้](#12-ความเข้ากันได้)
13. [อัปเดตและถอนการติดตั้ง](#13-อัปเดตและถอนการติดตั้ง)
14. [แก้ปัญหาเบื้องต้น](#14-แก้ปัญหาเบื้องต้น)
15. [โครงสร้าง repository](#15-โครงสร้าง-repository)
16. [Links](#16-links)
17. [License](#17-license)

---

## 1. สิ่งที่ต้องมีก่อนติดตั้ง

| สิ่งที่ต้องมี | รายละเอียด |
|---|---|
| Git | ใช้ clone หรือ pull เวอร์ชันล่าสุด |
| Agent ที่รองรับ skills | เช่น OpenCode, Claude Code หรือ harness ที่อ่าน `SKILL.md` |
| สิทธิ์เขียนโฟลเดอร์ | เขียนใน skills directory ของ user หรือโปรเจกต์ |
| Node.js 22.20+ | เฉพาะเมื่อติดตั้งด้วย `npx skills add` |
| Runtime ของ skill | ไม่มี build step หรือ runtime dependency; `package.json` ใช้สำหรับเผยแพร่บน npm |

ถ้า agent ไม่รองรับ skills โดยตรง ยังใช้ได้โดยอ้าง `SKILL.md` เป็น instructions
ของโปรเจกต์ (ดู [ข้อ 5.7](#57-ใช้กับ-agent-ที่ไมรองรับ-skills))

---

## 2. Quick start

```bash
# วิธีที่แนะนำ: ต้องมี Node.js 22.20+
npx skills add sutin1234/modern-web-unslop \
  --skill modern-web-unslop -a opencode -g -y
```

หรือติดตั้งเองด้วย Git:

```bash
mkdir -p ~/.config/opencode/skills
git clone https://github.com/sutin1234/modern-web-unslop.git \
  ~/.config/opencode/skills/modern-web-unslop
```

จากนั้นเปิด session ใหม่ แล้วสั่งงาน เช่น:

```text
ใช้ skill modern-web-unslop review โค้ดที่เปลี่ยนใน branch นี้
โฟกัส abstraction เกินจำเป็น, type ที่อ่อน, และ accessibility
ยังไม่ต้องแก้ไฟล์
```

ถ้าใช้ Claude Code:

- ติดตั้งด้วย npx → เปลี่ยน `-a opencode` เป็น `-a claude-code`
- ติดตั้งด้วย Git → เปลี่ยนพาธเป็น `~/.claude/skills/modern-web-unslop`

รายละเอียดทุกแพลตฟอร์มอยู่ใน [ข้อ 5](#5-วิธีติดตั้ง)

---

## 3. Skill นี้มีอะไรบ้าง

```text
modern-web-unslop/
├── SKILL.md                    # แกนหลัก: หลักการ, workflow 5 ขั้น, กฎคุณภาพ
├── package.json                # metadata สำหรับเผยแพร่บน npm
├── references/                 # เอกสารเชิงลึก 26 หัวข้อ (โหลดเฉพาะที่เกี่ยว)
├── templates/
│   ├── audit-report.md         # รูปแบบรายงาน audit + scorecard
│   ├── completion-report.md    # รูปแบบสรุปงานเมื่อเสร็จ
│   ├── review-report.md        # รูปแบบรายงาน code review
│   ├── verify-report.md        # รูปแบบรายงานผล verify UI ด้วย Playwright
│   └── verify.spec.ts          # scaffold ชั่วคราวสำหรับรัน Playwright
├── scripts/
│   ├── check-skill.mjs           # ตรวจ frontmatter, links, counts (ใช้ใน CI)
│   ├── update-readme.mjs         # sync version pins และจำนวน reference/template
│   ├── update-changelog.mjs      # สร้าง section changelog จาก commits
│   ├── release.mjs               # bump version, commit, tag, push
│   ├── publish.mjs               # preflight แล้ว publish ขึ้น npm
│   ├── scan-danger.mjs           # สแกน secrets, command อันตราย, workflow
│   └── scan-prompt-injection.mjs # สแกนคำสั่งแอบแฝงในเนื้อหา skill
├── assets/                     # logo และ banner
│   ├── logo.svg
│   ├── logo-banner.svg
│   └── logo-banner-dark.svg
└── README.md
```

### SKILL.md

- **Operating principles 8 ข้อ** — เข้าใจก่อนแก้, แก้ปัญหาจริง, เลือกวิธีเล็กที่สุด,
  เคารพ convention, ใช้ platform ให้คุ้ม, รักษา behavior, ห้ามกุผลการทดสอบ, อธิบาย trade-off
- **Workflow 5 ขั้น** — Discover → Plan → Implement → Review → Verify
- **Task sizing** — Quick / Standard / Audit / Verify พร้อมเกณฑ์ escalate
- **Stop and ask** — หยุดถามเมื่อต้องใช้ credential, production data, หรือเสี่ยงเกินไป
- **Quality rules** แยกตามด้าน พร้อมลิงก์ไป reference ที่เกี่ยวข้อง
- **Anti-slop decision test** 6 คำถามก่อนเพิ่มอะไรลงโปรเจกต์
- **Audit mode** — ตรวจและรายงานก่อนแก้
- **Completion report** — สรุปสิ่งที่เปลี่ยน, check ที่รันจริง, ข้อจำกัด

### References (26 ไฟล์)

| หมวด | ไฟล์ | ใช้เมื่อไหร่ |
|---|---|---|
| แกนคุณภาพ | [code-quality.md](references/code-quality.md) | ตรวจความอ่านง่าย, type, error handling, boundary |
| แกนคุณภาพ | [architecture.md](references/architecture.md) | ตัดสินใจเรื่อง abstraction, module boundary, state ownership |
| แกนคุณภาพ | [anti-patterns.md](references/anti-patterns.md) | หา AI slop และ overengineering |
| Discovery | [project-discovery.md](references/project-discovery.md) | ตรวจ stack/version/scripts/trust boundaries และ red flags ก่อนลงมือ |
| Security | [security-audit.md](references/security-audit.md) | สแกนช่องโหว่, threat model, จัดระดับ risk และรายงานหลักฐาน |
| Tooling | [eslint.md](references/eslint.md) | ตั้ง/รีวิว ESLint, flat config, typed linting |
| Tooling | [prettier.md](references/prettier.md) | ตั้ง/รีวิว Prettier และแยกหน้าที่กับ ESLint |
| ภาษา | [typescript.md](references/typescript.md) | type ที่สื่อ contract จริง, runtime validation |
| Svelte | [svelte5.md](references/svelte5.md) | runes, effect, component, reactivity |
| Svelte | [sveltekit.md](references/sveltekit.md) | routing, data loading, form actions, SSR |
| React | [react.md](references/react.md) | hooks, state, effects, memoization, server/client boundary |
| React | [nextjs.md](references/nextjs.md) | App Router, caching, Server Actions, images/fonts |
| Solid | [solidjs.md](references/solidjs.md) | signals, memos, effects, stores, control flow, SSR/SolidStart |
| Vue | [vue.md](references/vue.md) | Composition API, reactivity, composables, SSR |
| Angular | [angular.md](references/angular.md) | signals, standalone, templates, SSR/hydration |
| Angular | [analogjs.md](references/analogjs.md) | file-based routing, `.server.ts`, SSR/SSG, API routes |
| UI | [modern-css.md](references/modern-css.md) | layout, responsive, CSS maintainability |
| UI | [accessibility.md](references/accessibility.md) | semantic HTML, keyboard, focus, forms, motion |
| UI | [forms.md](references/forms.md) | label, error association, validation, pending state, progressive enhancement |
| UI | [ux-writing.md](references/ux-writing.md) | label/button, error copy, empty state, success message, tone, i18n |
| UI | [ui-states.md](references/ui-states.md) | loading, empty, error, offline, stale, pending states |
| SEO | [seo-metadata.md](references/seo-metadata.md) | title/description, canonical, indexing, Open Graph, structured data, sitemap |
| i18n | [i18n-rtl.md](references/i18n-rtl.md) | locale routing, Intl formatting, plurals, RTL, bidi, testing |
| Performance | [web-performance.md](references/web-performance.md) | JS/dependency cost, network, images, rendering |
| Testing | [testing.md](references/testing.md) | เลือก test level, test behavior ไม่ใช่ implementation |
| Verification | [verify.md](references/verify.md) | รัน Playwright, assert UI, screenshot ชั่วคราวแล้วลบ |

### Templates (5 ไฟล์)

| ไฟล์ | ใช้เมื่อไหร่ |
|---|---|
| [audit-report.md](templates/audit-report.md) | รายงาน audit พร้อม scorecard 100 คะแนน และ finding แยก severity |
| [completion-report.md](templates/completion-report.md) | สรุปงาน: changes, decisions, checks, limitations |
| [review-report.md](templates/review-report.md) | รายงาน code review: findings, required/recommended/nits |
| [verify-report.md](templates/verify-report.md) | รายงานผล UI verification: flows, assertions, console/network, cleanup |
| [verify.spec.ts](templates/verify.spec.ts) | scaffold Playwright: assert outcome, เก็บ console/network, screenshot ลง temp แล้วลบ |

---

## 4. Workflow

```text
Discover → Plan → Implement → Review → Verify → Completion report
```

| ขั้น | ทำอะไร | Gate |
|---|---|---|
| **1. Discover** | อ่านโค้ด, config, version, scripts, convention | ถ้าไม่รู้ version → ห้ามเดา API |
| **2. Plan** | แปลงคำขอเป็น acceptance criteria, ระบุ scope เล็กที่สุด | ถ้า criteria คลุมเครือ → ถามหรือระบุสมมติฐาน |
| **3. Implement** | แก้ตาม convention, ครบ loading/empty/error, secrets อยู่ server | ห้ามเพิ่ม dependency/abstraction โดยไม่มีเหตุ |
| **4. Review** | ตรวจ diff: abstraction เกิน, type อ่อน, a11y, JS ที่ไม่จำเป็น, test ที่ brittleness | เจอปัญหา → กลับไปแก้ |
| **5. Verify** | formatter → linter → typecheck → test → e2e → build → a11y/perf | รันไม่ได้ → บอกว่าทำไม ห้ามกุผล |

สำหรับ UI: รัน flow จริงใน browser, assert พฤติกรรม, ใช้ screenshot เป็นหลักฐานชั่วคราว
แล้วลบ artifacts ทั้งหมด จากนั้นรายงานตาม `templates/verify-report.md`

### Task sizing

| ขนาด | ตัวอย่าง | กระบวนการขั้นต่ำ |
|---|---|---|
| **Quick** | แก้ข้อความ, style เฉพาะจุด, typo, บั๊กเล็ก | อ่านไฟล์, แก้, รัน check ที่แคบที่สุด, รายงานสั้น |
| **Standard** | ฟีเจอร์, bug fix, refactor, dependency/config | workflow 5 ขั้น + completion report |
| **Audit** | review ทั้งโปรเจกต์/PR, security review | ตรวจและรายงานก่อน, แก้เมื่อถูกขอ, ใช้ template ที่ตรง |
| **Verify** | พิสูจน์ UI flow ใน browser | รัน flow, assert, รายงานด้วย verify template, แก้โค้ดเมื่อถูกขอ |

เพิ่มเป็น Standard เมื่อแตะ trust boundary, เปลี่ยน public behavior, แตะข้อมูล,
เพิ่ม dependency, หรือ verify ด้วย check ที่มีอยู่ไม่ได้

**Stop and ask** เมื่อต้องใช้ credential, production data, destructive migration,
scope กำกวม, ไม่มีทาง verify, หรือคำขอขัดกับ security/accessibility

---

## 5. วิธีติดตั้ง

เลือกวิธีใดวิธีหนึ่งต่อไปนี้

### 5.1 ติดตั้งด้วย `npx skills add` (แนะนำ)

CLI ของ ecosystem Agent Skills (แพ็กเกจ `skills` บน npm) จะ clone repo,
ค้นหา skill, วางไฟล์ที่ canonical location, สร้าง symlink เข้า agent directory
และบันทึก lock file ให้

**ต้องมี:** Node.js 22.20 ขึ้นไป และรันจากโฟลเดอร์โปรเจกต์ (ถ้าไม่ใส่ `-g`)

```bash
npx skills add sutin1234/modern-web-unslop
```

ขั้นตอนแบบ interactive:

1. ตรวจจับ agent ที่ติดตั้งในเครื่อง เช่น OpenCode หรือ Claude Code
2. clone repo และค้นหา skill (repo นี้มี 1 skill: `modern-web-unslop`)
3. เลือก skill, agent, scope (project/global), และวิธีติดตั้ง (symlink/copy)
4. ติดตั้งและสร้าง `skills-lock.json` สำหรับ project scope

ตัวอย่างคำสั่งที่ไม่ต้องตอบ prompt:

```bash
# ติดตั้งลง OpenCode ระดับโปรเจกต์
npx skills add sutin1234/modern-web-unslop \
  --skill modern-web-unslop -a opencode -y

# ติดตั้งระดับ global ใช้ได้ทุกโปรเจกต์
npx skills add sutin1234/modern-web-unslop \
  --skill modern-web-unslop -a opencode -g -y

# ติดตั้งให้ทุก agent ที่ตรวจพบ
npx skills add sutin1234/modern-web-unslop \
  --skill modern-web-unslop --agent '*' -y

# ใช้ copy แทน symlink
npx skills add sutin1234/modern-web-unslop \
  --skill modern-web-unslop -a opencode --copy -y

# ดูรายการ skill ใน repo โดยไม่ติดตั้ง
npx skills add sutin1234/modern-web-unslop --list

# ปักหมุด tag หรือ commit
npx skills add sutin1234/modern-web-unslop@<tag-or-commit> \
  --skill modern-web-unslop -a opencode -y
```

| Option | ความหมาย |
|---|---|
| `-g, --global` | ติดตั้งระดับ user แทนโปรเจกต์ |
| `-a, --agent <agents...>` | ระบุ agent เช่น `opencode`, `claude-code` |
| `-s, --skill <skills...>` | ระบุ skill หรือ glob (`'*'` = ทั้งหมด) |
| `-l, --list` | แสดงรายการ skill โดยไม่ติดตั้ง |
| `--copy` | คัดลอกไฟล์แทนการสร้าง symlink |
| `-y, --yes` | ข้าม confirmation ทั้งหมด |
| `--all` | ติดตั้งทุก skill ให้ทุก agent |
| `--gitignore` | เพิ่ม path ที่ติดตั้งลง `.gitignore` |
| `--bypass-audit` | ข้าม security audit ของ skills.sh (ใช้ด้วยความระมัดระวัง) |

ผลลัพธ์:

- **Project scope** — canonical copy ที่ `.agents/skills/modern-web-unslop`
  แล้ว symlink เข้า skills directory ของ agent พร้อม `skills-lock.json`
- **Global scope** — ติดตั้งใน user skills directory ของ agent ที่เลือก

จัดการหลังติดตั้ง:

```bash
npx skills list                    # ดูที่ติดตั้ง
npx skills check                   # เช็ค update / local changes
npx skills update modern-web-unslop
npx skills install --frozen-lockfile   # restore สำหรับ CI
npx skills remove modern-web-unslop
```

ข้อควรระวัง:

- skill คือคำสั่งที่ agent ทำตาม — ควรอ่าน source ก่อนติดตั้ง
- `npx skills` ดึง CLI เวอร์ชันล่าสุดทุกครั้ง ถ้าต้องการ reproducible
  ให้ปัก version เช่น `npx skills@1.10.1 add ...`
- ปิด telemetry ได้ด้วย `DISABLE_TELEMETRY=1` หรือ `DO_NOT_TRACK=1`
- ถ้า symlink ไม่ทำงานบนระบบของคุณ ให้ใช้ `--copy`

### 5.2 ติดตั้งผ่าน npm

แพ็กเกจ [`modern-web-unslop`](https://www.npmjs.com/package/modern-web-unslop)
บน npm บรรจุ `SKILL.md`, `references/`, `templates/` และ `assets/` ไว้ที่ root
ของแพ็กเกจ

```bash
npm install -D modern-web-unslop skills
npx skills sync -y
```

`skills sync` จะค้นหา `SKILL.md` ที่ root ของ dependency แล้ว link เข้า
`.agents/skills/modern-web-unslop` และ agent directory ที่เลือก ทำให้ skill
อัปเดตตาม version ของ dependency

ระบุ agent และใช้ copy แทน symlink:

```bash
npx skills sync -a opencode -y
npx skills sync -a opencode --copy -y
```

ปักหมุด version:

```bash
npm install -D modern-web-unslop@1.0.11 skills
```

ถ้าต้องการอ่านหรือคัดลอกไฟล์เอง ไฟล์ทั้งหมดอยู่ที่
`node_modules/modern-web-unslop/`

### 5.3 OpenCode — ระดับ user

ติดตั้งครั้งเดียว ใช้ได้ทุกโปรเจกต์:

```bash
mkdir -p ~/.config/opencode/skills
git clone https://github.com/sutin1234/modern-web-unslop.git \
  ~/.config/opencode/skills/modern-web-unslop
```

ผลลัพธ์ที่ต้องได้:

```text
~/.config/opencode/skills/modern-web-unslop/SKILL.md
~/.config/opencode/skills/modern-web-unslop/references/...
~/.config/opencode/skills/modern-web-unslop/templates/...
```

> ถ้าเคยติดตั้งแล้วและต้องการอัปเดต ให้ใช้ `git pull --ff-only`
> (ดู [ข้อ 13](#13-อัปเดตและถอนการติดตั้ง))

### 5.4 Claude Code — ระดับ user

```bash
mkdir -p ~/.claude/skills
git clone https://github.com/sutin1234/modern-web-unslop.git \
  ~/.claude/skills/modern-web-unslop
```

### 5.5 ระดับโปรเจกต์ (Claude Code)

ใช้เมื่ออยากให้ทีมเดียวกันได้ skill นี้ไปด้วย:

```bash
mkdir -p .claude/skills
cp -R /path/to/modern-web-unslop .claude/skills/modern-web-unslop
rm -rf .claude/skills/modern-web-unslop/.git
```

หมายเหตุ:

- การ `git clone` ซ้อนเข้าไปในโปรเจกต์จะสร้าง nested repository ซึ่งมักไม่พึงประสงค์
  ให้คัดลอกไฟล์ หรือใช้ git submodule ตามนโยบายของทีม
- ตรวจ paths ของ harness ที่ใช้ก่อนติดตั้ง เพราะแต่ละเครื่องมือวาง skills ต่างกัน

### 5.6 ติดตั้งแบบไม่ใช้ Git

```bash
# ดาวน์โหลด source archive จาก GitHub แล้วแตกไฟล์
curl -L https://github.com/sutin1234/modern-web-unslop/archive/refs/heads/main.tar.gz \
  -o /tmp/modern-web-unslop.tar.gz
tar -xzf /tmp/modern-web-unslop.tar.gz -C /tmp
mv /tmp/modern-web-unslop-main ~/.config/opencode/skills/modern-web-unslop
rm /tmp/modern-web-unslop.tar.gz
```

หรือคัดลอกโฟลเดอร์จากเครื่องอื่น:

```bash
scp -r user@host:/path/modern-web-unslop \
  ~/.config/opencode/skills/modern-web-unslop
```

### 5.7 ใช้กับ agent ที่ไม่รองรับ skills

ถ้า agent อ่านแค่ instructions ของโปรเจกต์:

1. คัดลอกโฟลเดอร์ไว้ในโปรเจกต์ เช่น `docs/skills/modern-web-unslop/`
2. เพิ่มบรรทัดใน `AGENTS.md`, `CLAUDE.md`, หรือไฟล์ instructions ที่ agent อ่าน:

```text
สำหรับงานเว็บ ให้ทำตาม docs/skills/modern-web-unslop/SKILL.md
และเปิด reference ที่เกี่ยวข้องใน docs/skills/modern-web-unslop/references/
```

3. ระบุให้ชัดว่าให้ยึด workflow 5 ขั้นและกฎ "ห้ามอ้างผลการทดสอบที่ไม่ได้รัน"

### 5.8 ใช้เป็น project instruction ชั่วคราว

ถ้าไม่อยากติดตั้งถาวร ให้วางเนื้อหา `SKILL.md` ไว้บนสุดของ prompt
หรือแนบไฟล์ให้ agent ในเซสชันนั้น แล้วระบุให้อ่าน reference ตามงาน
วิธีนี้ไม่คงอยู่ข้าม session

---

## 6. ตรวจสอบว่าติดตั้งสำเร็จ

### 6.1 ตรวจไฟล์

```bash
ls -la ~/.config/opencode/skills/modern-web-unslop/SKILL.md
find ~/.config/opencode/skills/modern-web-unslop/references -name '*.md' | wc -l
# ต้องได้ 26
find ~/.config/opencode/skills/modern-web-unslop/templates -type f | wc -l
# ต้องได้ 5 (4 Markdown + 1 Playwright scaffold)

# ถ้าติดตั้งด้วย npx skills
npx skills list
```

### 6.2 ตรวจว่า agent โหลด skill

1. เปิด session ใหม่ (skill มักถูกค้นหาตอนเริ่ม session)
2. สั่งงานที่เข้าเงื่อนไข หรือเรียกชื่อ skill ตรง ๆ:

```text
ใช้ skill modern-web-unslop
ช่วยบอกว่าคุณมี reference อะไรบ้าง และจะใช้ตัวไหนกับงาน SvelteKit
```

ผลที่ควรได้: agent อ้าง `SKILL.md`, ระบุ references ที่เกี่ยวข้อง
และไม่พยายามสร้างขั้นตอนนอกเหนือจาก workflow

### 6.3 ทดสอบด้วยงานเล็ก

```text
ใช้ modern-web-unslop ตรวจไฟล์ nàyแบบสั้น ๆ
ชี้เฉพาะปัญหาที่มีหลักฐานในโค้ด พร้อม file:line
ยังไม่ต้องแก้
```

ถ้า agent ตอบแบบมีโครง finding/evidence แสดงว่าโหลด skill ได้ถูกต้อง

---

## 7. การเรียกใช้

Skill จะถูกโหลดอัตโนมัติเมื่อ prompt เข้าเงื่อนไขใน `description`
หรือบังคับด้วยประโยค เช่น:

- `ใช้ skill modern-web-unslop ...`
- `ทำตาม modern-web-unslop workflow ...`
- `audit ตาม modern-web-unslop ...`

### สูตร prompt ที่ได้ผลดี

```text
บริบท + เป้าหมาย + ขอบเขต + ข้อจำกัด + acceptance criteria + วิธีตรวจสอบ
```

ตัวอย่าง:

```text
ใช้ modern-web-unslop แก้หน้า checkout

บริบท: SvelteKit + TypeScript, ปุ่มชำระเงินกดแล้วไม่มี feedback
เป้าหมาย: ผู้ใช้เห็นสถานะ pending/success/error ชัดเจน
ขอบเขต: src/routes/checkout/*
ข้อจำกัด: ไม่เพิ่ม dependency, ใช้ form actions เดิม
Acceptance criteria:
- [ ] กดชำระเงินแล้วปุ่ม disabled ระหว่างรอ
- [ ] สำเร็จ → ไปหน้าสำเร็จและมีข้อความยืนยัน
- [ ] ผิดพลาด → แสดง error ที่ผู้ใช้อ่านเข้าใจ
ตรวจสอบ: lint, typecheck, test ของ action, Playwright flow
```

### เลือกโหมดให้ตรงงาน

| ต้องการ | ระบุใน prompt |
|---|---|
| ลงมือแก้ | "แก้ / เพิ่ม / refactor" + acceptance criteria |
| ตรวจก่อนแก้ | "review / ยังไม่ต้องแก้" |
| รายงานทั้งระบบ | "audit" + ขอบเขต + template |
| ตรวจ security | "security audit" + `references/security-audit.md` |
| พิสูจน์ UI | "verify ด้วย Playwright" + `templates/verify-report.md` |

---

## 8. ตัวอย่างการใช้งานแต่ละ use case

### 8.1 เขียนฟีเจอร์ใหม่

```text
ใช้ modern-web-unslop เพิ่มหน้า dashboard แสดงรายการคำสั่งซื้อล่าสุด 10 รายการ

เป้าหมาย: ผู้ใช้เห็นรายการและจัดการ state ได้ครบ
ขอบเขต: src/routes/orders/+page.svelte และ loader ที่เกี่ยวข้อง
ข้อจำกัด: ใช้ component/design token เดิม, ห้ามเพิ่ม state library
Acceptance criteria:
- [ ] มี loading, empty, error states
- [ ] ใช้ keyboard ได้และมี focus ที่มองเห็น
- [ ] responsive ที่ 390px และ 1280px
Non-goals: ไม่ต้องทำ filter ขั้นสูง
ตรวจสอบ: lint, typecheck, test ของ loader, Playwright flow เปิดหน้า
```

### 8.2 แก้บั๊กที่มีอยู่

```text
ใช้ modern-web-unslop แก้ฟอร์มสมัครสมาชิกที่กด submit แล้วเงียบ

เป้าหมาย: มี feedback ชัดเจนทั้งสำเร็จและผิดพลาด
ขอบเขต: ฟอร์ม signup และ action ที่เกี่ยวข้อง
ข้อจำกัด: ไม่เพิ่ม dependency, ใช้ pattern form action เดิม
Acceptance criteria:
- [ ] กรอกถูก → สร้างบัญชีและแจ้งสำเร็จ
- [ ] อีเมลซ้ำ → error ใต้ช่องอีเมล
- [ ] กดซ้ำระหว่างรอ → ปุ่ม disabled และไม่สร้างซ้ำ
ตรวจสอบ: lint, typecheck, unit test validation, Playwright flow กรอกฟอร์ม
```

### 8.3 Review code / PR

```text
review การเปลี่ยนแปลงใน branch นี้แบบ modern-web-unslop
โฟกัส: unnecessary abstraction, weak types, a11y, loading/error states
รายงานเป็น finding ที่มี file:line + impact + fix ที่เล็กที่สุด
ยังไม่ต้องแก้ไฟล์ และแยก "ต้องแก้" กับ "ข้อเสนอแนะ"
```

### 8.4 Audit ทั้งโปรเจกต์หรือหน้าเดียว

```text
audit โปรเจกต์นี้ตาม modern-web-unslop
ขอบเขต: app routes ทั้งหมด ไม่รวม generated code
ใช้ templates/audit-report.md
มี scorecard + finding ตาม severity
ตรวจ lint, typecheck, test, build จริง และระบุ checks ที่รันไม่ได้
```

```text
audit หน้า checkout เท่านั้น
เน้น accessibility, error handling, และ performance ของ images/JS
ยังไม่ต้องแก้โค้ด
```

### 8.5 Refactor / ลด overengineering

```text
refactor โมดูลนี้ให้เรียบง่ายขึ้นโดยไม่เปลี่ยน behavior
เป้าหมาย: ลบ wrapper ที่ไม่มีประโยชน์, รวม logic ซ้ำ, ทำให้ data flow อ่านง่าย
ข้อจำกัด: ห้ามเปลี่ยน public API และห้ามเพิ่ม dependency
ต้องมี test ยืนยัน behavior เดิมก่อนและหลัง
```

### 8.6 Performance

```text
ปรับ performance หน้า product listing
เริ่มจากวัดก่อน: build size, Lighthouse, network waterfall
เสนอเฉพาะสิ่งที่วัดแล้วเห็นผล และบอก trade-off
อย่า optimize แบบเดา
```

### 8.7 Accessibility

```text
ตรวจ accessibility ของฟอร์มนี้ตาม WCAG 2.2
โฟกัส keyboard flow, focus management, labels, error association
แก้เฉพาะ defect ที่ยืนยันได้ และบอกสิ่งที่ทดสอบด้วย screen reader ไม่ได้
```

### 8.8 Testing

```text
เพิ่ม test สำหรับ flow ชำระเงิน
เลือก test level ที่ให้ความมั่นใจมากที่สุดโดยไม่ brittleness
ครอบ success, validation error, และ network failure
รัน test จริงแล้วรายงานผล
```

### 8.9 UI Verification ด้วย Playwright

```text
verify หน้า login ด้วย Playwright ตาม modern-web-unslop
- รัน flow จริงใน browser
- assert ผู้ใช้เห็นข้อความ/ปลายทางที่ถูกต้อง
- ถ่าย screenshot เฉพาะ state สำคัญ
- ตรวจ console error และ failed requests
- ลบ screenshot/trace/spec ชั่วคราว แล้วยืนยัน git status
รายงานตาม templates/verify-report.md
```

### 8.10 Framework-specific

```text
[SvelteKit] ทำฟอร์มนี้ให้ใช้ progressive enhancement และทำงานได้แม้ JS ปิด
ตรวจ version ของ SvelteKit ก่อนเลือก API
```

```text
[React] ลด useEffect ที่ใช้ derive state
เปลี่ยนเป็นคำนวณระหว่าง render หรือ useMemo เฉพาะที่วัดแล้วว่าคุ้ม
อธิบายว่าทำไมแต่ละ effect จึงไม่จำเป็น
```

```text
[Next.js] ตรวจ caching ของหน้า catalog
บอกว่า route ไหน static/dynamic, ข้อมูล per-user ถูก cache ผิดหรือไม่
และต้อง revalidate อะไรหลัง mutation
```

```text
[SolidJS] ตรวจว่ามี signal ที่ควรเป็น derived function หรือ createMemo แทน
และมี effect ที่ใช้ copy state อยู่หรือไม่ — เอา effect ที่ไม่จำเป็นออก
```

```text
[Angular] ย้าย state ของหน้านี้ไปใช้ signals
ใช้ computed สำหรับ derived state, effect เฉพาะ sync ภายนอก
รักษา behavior เดิมและรัน test
```

```text
[Vue] ตรวจว่ามี state ซ้ำที่ควรใช้ computed แทน watcher หรือไม่
และตรวจ cleanup ของ listeners/timers
```

```text
[AnalogJS] ตรวจว่า page loader อยู่ฝั่ง server ถูกต้อง
และไม่มีการรั่ว secret ไป client bundle
```

### 8.11 UI / Design

```text
ปรับหน้า landing นี้ให้มี hierarchy และไม่เป็น template สำเร็จรูป
ใช้ typography/spacing/contrast แทน decoration
ห้ามเพิ่ม gradient/glass effect ถ้าไม่มีหน้าที่
คง content และ accessibility เดิม
```

### 8.12 Security audit

```text
audit security ของโปรเจกต์นี้ตาม references/security-audit.md
โฟกัส authentication, authorization, input sinks, secrets, dependencies
และ framework boundaries

- ระบุ threat model และ scope
- ให้ severity + confidence (Verified/Suspected) + evidence ที่ redact แล้ว
- แยก checks ที่รันจริงกับที่ยังไม่ได้ตรวจ
- ยังไม่ต้องแก้โค้ด เว้นแต่เป็นช่องโหว่ที่ active
```

### 8.13 Tooling (ESLint / Prettier)

```text
ตั้ง ESLint flat config สำหรับ SvelteKit + TypeScript
ใช้ recommended + typed linting เท่าที่คุ้ม
ให้ Prettier จัดการ formatting และปิด rule ที่ชนกัน
รัน lint จริงแล้วรายงานผล
```

### 8.14 ฟอร์ม

```text
ตรวจฟอร์มสมัครสมาชิกตาม references/forms.md

- label, autocomplete, input type และ error association
- server validation เป็นแหล่งความจริง และ client rule ตรงกัน
- pending state, duplicate submit, การเก็บค่าที่ผู้ใช้กรอกเมื่อ error
- ทดสอบ keyboard flow และโฟกัสหลัง submit ไม่ผ่าน
รายงานสิ่งที่ยืนยันได้ และสิ่งที่ยังไม่ได้ทดสอบ
```

### 8.15 UX writing และ UI states

```text
ตรวจข้อความและสถานะ UI ของหน้า checkout ตาม references/ux-writing.md และ ui-states.md

- label/ปุ่มบอก action + object และใช้คำเดียวกันตลอด flow
- error บอกสาเหตุและทางแก้ ไม่ blame ผู้ใช้
- empty state แยก first-use กับ no-results และมี action ถัดไป
- loading/empty/error/offline/stale/pending ครบและไม่ทำให้จอว่าง
- ข้อความ success บอกว่าเปลี่ยนอะไร ไม่พึ่ง toast อย่างเดียว
รายงานสิ่งที่ยืนยันได้และสิ่งที่ยังไม่ได้ทดสอบ
```

### 8.16 SEO และ metadata

```text
ตรวจ SEO ของหน้า product ตาม references/seo-metadata.md

- title/description เฉพาะหน้าและตรงกับเนื้อหาจริง
- canonical เป็น absolute และ self-referencing
- หน้า private/preview ใช้ noindex ไม่ใช่ robots.txt disallow
- Open Graph ใช้ absolute image และอ่านได้ใน card
- JSON-LD ตรงกับเนื้อหาที่มองเห็นและ validate ผ่าน
- sitemap มีเฉพาะ canonical URL และอ้างใน robots.txt
รายงานสิ่งที่ยืนยันจาก HTML ที่ render จริง และสิ่งที่ยังไม่ได้ทดสอบ
```

### 8.17 Internationalization และ RTL

```text
ตรวจการรองรับหลายภาษาและ RTL ของหน้า dashboard ตาม references/i18n-rtl.md

- ข้อความทั้งหมดมาจาก translation source และใช้ ICU สำหรับ plural/select
- ไม่ต่อ string จาก fragment และไม่ใช้ข้อความอังกฤษเป็น key
- ตัวเลข/สกุลเงิน/วันที่/รายการใช้ Intl พร้อม locale และ timeZone ชัดเจน
- locale อยู่ใน URL และ <html lang> + dir ตรงกับภาษาที่ render จริง
- layout ใช้ logical properties และเช็ค RTL จริง ไม่ใช่แค่สลับ dir
- ไอคอนที่มีทิศทาง mirror แต่ logo และ media control ไม่ mirror
- ข้อความจากผู้ใช้ห่อด้วย <bdi> หรือ dir="auto"
รายงาน locale ที่ทดสอบแล้ว สิ่งที่ยังไม่ได้ทดสอบ และภาพหน้าจอชั่วคราวที่ลบแล้ว
```

---

## 9. การใช้ templates

### Audit

```text
ใช้ templates/audit-report.md
กรอก scorecard ตามหลักฐาน และให้ finding เรียงตาม severity
```

Template มี scorecard 100 คะแนน:
Code 25 / Architecture 20 / UI-UX 20 / Performance 15 / Accessibility 10 / Testing 10
พร้อมช่อง Checks performed ที่ต้องแยก Passed / Failed / Not run

### Verification

```text
ใช้ templates/verify-report.md
รายงาน flows, assertions, visual observations, console/network, cleanup
```

Template บังคับให้ยืนยันว่า screenshots/traces ถูกลบ และ `git status` สะอาด
เพื่อให้สอดคล้องกับนโยบาย "ใช้ภาพเป็นหลักฐานชั่วคราว"

### Completion

```text
ใช้ templates/completion-report.md
สรุปสิ่งที่เปลี่ยน, decisions, checks ที่รันจริง, limitations และ follow-ups
```

ใช้ทุกครั้งที่ลงมือแก้โค้ด เพื่อให้ปิดงานด้วยรายงานที่ตรวจสอบย้อนหลังได้

### Review

```text
ใช้ templates/review-report.md
รายงาน findings แยก Required / Recommended / Nits พร้อม file:line และ evidence
```

เหมาะกับ PR review ที่ไม่ต้องการ scorecard แบบ audit เต็มรูปแบบ

### Verification scaffold

```text
ใช้ templates/verify.spec.ts เป็นจุดเริ่มต้น
แทนที่ flow/selector ด้วยชื่อ accessible จริงของโปรเจกต์
รันแล้วลบ spec พร้อม artifacts ก่อนสรุปผล
```

Scaffold นี้ใช้ได้เฉพาะเมื่อโปรเจกต์มี Playwright อยู่แล้ว:
assert user-visible outcome, ดัก `console.error` และ `requestfailed`,
เก็บ screenshot ลง OS temp และลบใน `afterAll`

---

## 10. Prompt ที่ควรหลีกเลี่ยง

| Weak prompt | ปัญหา | ปรับเป็น |
|---|---|---|
| "ทำให้ UI สวยขึ้น" | ไม่มี acceptance criteria | "ปรับ hierarchy ของหน้า X โดยคง content และ a11y เดิม" |
| "เพิ่ม tests ให้ครบ" | วัดด้วยจำนวน ไม่ใช่คุณค่า | "เพิ่ม test ที่ครอบ success/error/edge ของ flow X" |
| "optimize ให้เร็วขึ้น" | ไม่มี baseline | "วัด LCP/INP ของหน้า X ก่อน แล้วเสนอ fix จากผลวัด" |
| "refactor ทั้งโปรเจกต์" | scope มหาศาล เสี่ยงพัง | "refactor เฉพาะโมดูล X โดยไม่เปลี่ยน public API" |
| "แก้ให้เป็น best practice" | คลุมเครือ ขัด convention | ระบุ stack/version/ข้อจำกัด และยึด pattern เดิม |

---

## 11. หลักการสำคัญ

1. **เข้าใจก่อนเปลี่ยน** — อ่าน repo และ version จริงก่อนเลือก API
2. **แก้ปัญหาให้เล็กที่สุด** — ไม่ under-engineer และไม่ over-engineer
3. **พิสูจน์ได้** — ห้ามอ้างว่า test/build/lint ผ่านถ้าไม่ได้รัน
4. **แยก defect กับ preference** — ความชอบส่วนตัวไม่ใช่บั๊ก
5. **ลบหลักฐานชั่วคราว** — screenshot/trace/report ใช้แล้วต้องเก็บกวาด

---

## 12. ความเข้ากันได้

| Stack | Reference |
|---|---|
| Svelte 5 / SvelteKit | `svelte5.md`, `sveltekit.md` |
| React | `react.md` |
| Next.js | `nextjs.md` |
| Solid / SolidStart | `solidjs.md` |
| Vue | `vue.md` |
| Angular | `angular.md` |
| AnalogJS | `analogjs.md` |
| TypeScript | `typescript.md` |
| Modern CSS / A11y | `modern-css.md`, `accessibility.md` |
| Forms | `forms.md` |
| UX writing | `ux-writing.md` |
| UI states | `ui-states.md` |
| SEO / Metadata | `seo-metadata.md` |
| i18n / RTL | `i18n-rtl.md` |
| Performance | `web-performance.md` |
| Testing / Verification | `testing.md`, `verify.md` |
| ESLint / Prettier | `eslint.md`, `prettier.md` |
| Security | `security-audit.md` |

Skill นี้ไม่ผูกกับเวอร์ชันใดเวอร์ชันหนึ่ง — ทุก reference สั่งให้ตรวจ version
และ convention ของโปรเจกต์ก่อนเลือก API

---

## 13. อัปเดตและถอนการติดตั้ง

### อัปเดต (ติดตั้งด้วย npx skills)

```bash
npx skills check                    # เช็ค update และ local changes
npx skills update modern-web-unslop
```

ถ้าต้องการ restore จาก lock ใน CI:

```bash
npx skills install --frozen-lockfile
```

### ปักหมุดเวอร์ชัน

repo มี tag `v1.0.11` ขึ้นไป ใช้เมื่อต้องการผลลัพธ์ที่ทำซ้ำได้:
ดูประวัติการเปลี่ยนแปลงได้ใน [CHANGELOG.md](CHANGELOG.md)

```bash
# ติดตั้งด้วย npx
npx skills add sutin1234/modern-web-unslop@v1.0.11 \
  --skill modern-web-unslop -a opencode -g -y

# ติดตั้งด้วย Git
git fetch --tags
git checkout v1.0.11
```

การ checkout tag จะทำให้อยู่สถานะ detached HEAD — กลับไปรับ update ด้วย
`git checkout main` ก่อน `git pull --ff-only`

### อัปเดต (ติดตั้งด้วย Git)

```bash
cd ~/.config/opencode/skills/modern-web-unslop
git pull --ff-only
```

หรือติดตั้งใหม่ทับ:

```bash
rm -rf ~/.config/opencode/skills/modern-web-unslop
git clone https://github.com/sutin1234/modern-web-unslop.git \
  ~/.config/opencode/skills/modern-web-unslop
```

### อัปเดต (ติดตั้งแบบคัดลอก)

ดาวน์โหลดหรือคัดลอกเวอร์ชันใหม่มาทับทั้งโฟลเดอร์
อย่าลบเฉพาะ `SKILL.md` เพราะ references และ templates อาจเปลี่ยนด้วย

### ถอนการติดตั้ง

ถ้าติดตั้งด้วย `npx skills`:

```bash
npx skills remove modern-web-unslop
```

ถ้าติดตั้งเองด้วย Git:

```bash
rm -rf ~/.config/opencode/skills/modern-web-unslop
```

สำหรับ Claude Code:

```bash
rm -rf ~/.claude/skills/modern-web-unslop
```

สำหรับระดับโปรเจกต์ ให้ลบโฟลเดอร์ที่คัดลอกไว้และบรรทัดที่อ้างถึงใน
`AGENTS.md` / `CLAUDE.md` (ถ้ามี)

---

## 14. แก้ปัญหาเบื้องต้น

| อาการ | สาเหตุที่เป็นไปได้ | วิธีแก้ |
|---|---|---|
| Agent ไม่โหลด skill | session เก่า หรือ description ไม่ตรงงาน | เปิด session ใหม่ และเรียกชื่อ skill ตรง ๆ |
| หา SKILL.md ไม่เจอ | วางซ้อนผิดชั้น เช่น `skills/modern-web-unslop/modern-web-unslop/SKILL.md` | ให้ `SKILL.md` อยู่ที่รากของโฟลเดอร์ skill |
| อ่าน reference ไม่ได้ | คัดลอกแค่ `SKILL.md` | คัดลอกทั้ง `references/` และ `templates/` |
| Permission denied | โฟลเดอร์เป็นของ user อื่น | ตรวจสิทธิ์และเจ้าของไฟล์ |
| `git pull` ขึ้น divergent | มีการแก้ไฟล์ในเครื่อง | commit/stash หรือติดตั้งใหม่ทับ |
| Git เตือน dubious ownership | โฟลเดอร์เป็นของ user อื่น | ตั้ง `safe.directory` เฉพาะพาธนั้น หรือแก้เจ้าของไฟล์ |
| `npx skills add` ใช้ไม่ได้ | Node.js เก่ากว่า 22.20 | อัปเกรด Node.js แล้วลองใหม่ |
| npx ติดตั้งแล้ว agent ไม่เห็น | ไม่ได้ระบุ agent หรือ symlink ผิด | ใช้ `npx skills list` และระบุ `-a <agent>` |
| npx ค้างที่ prompt | รันใน CI หรือ terminal ที่ไม่ interactive | ใส่ `--skill`, `-a`, `-y` |
| CI `Validate skill` ไม่ผ่าน | frontmatter, link, หรือจำนวนไฟล์ไม่ตรงกับ README | รัน `node scripts/check-skill.mjs` แล้วแก้ตาม error |
| Agent ตอบไม่ตรง workflow | ไม่ได้ระบุขอบเขต/acceptance | ใช้สูตร prompt ใน [ข้อ 7](#7-การเรียกใช้) |
| ใช้กับ agent ที่ไม่รองรับ skills | ไม่มีกลไกโหลด `SKILL.md` | ทำตาม [ข้อ 5.7](#57-ใช้กับ-agent-ที่ไมรองรับ-skills) |

---

## 15. โครงสร้าง repository

```text
.
├── SKILL.md
├── README.md
├── CHANGELOG.md
├── LICENSE
├── package.json
├── .gitignore
├── .github/
│   └── workflows/
│       ├── prompt-injection-scan.yml
│       ├── publish-npm.yml
│       ├── security-scan.yml
│       └── validate-skill.yml
├── assets/
│   ├── logo.svg
│   ├── logo-banner.svg
│   └── logo-banner-dark.svg
├── references/
│   ├── accessibility.md
│   ├── analogjs.md
│   ├── angular.md
│   ├── anti-patterns.md
│   ├── architecture.md
│   ├── code-quality.md
│   ├── eslint.md
│   ├── forms.md
│   ├── i18n-rtl.md
│   ├── modern-css.md
│   ├── nextjs.md
│   ├── prettier.md
│   ├── project-discovery.md
│   ├── react.md
│   ├── security-audit.md
│   ├── seo-metadata.md
│   ├── solidjs.md
│   ├── svelte5.md
│   ├── sveltekit.md
│   ├── testing.md
│   ├── typescript.md
│   ├── ui-states.md
│   ├── ux-writing.md
│   ├── verify.md
│   ├── vue.md
│   └── web-performance.md
├── scripts/
│   ├── check-skill.mjs
│   ├── update-readme.mjs
│   ├── update-changelog.mjs
│   ├── release.mjs
│   ├── publish.mjs
│   ├── scan-danger.mjs
│   └── scan-prompt-injection.mjs
├── templates/
│   ├── audit-report.md
│   ├── completion-report.md
│   ├── review-report.md
│   ├── verify-report.md
│   └── verify.spec.ts
└── test/
    └── package.test.mjs
```

### Development scripts

ทุก script เป็น Node built-ins ล้วน ไม่มี dependency และใช้ได้กับ Node.js 22+

| คำสั่ง | ทำอะไร |
|---|---|
| `npm run check` | ตรวจ frontmatter, links, counts, และ reference/template ที่ยังไม่ถูกอ้างใน README |
| `npm run lint` | รัน `check` แล้วตามด้วยสแกน dangerous content และ prompt injection |
| `npm test` | รัน Node test runner ตรวจ tarball ที่จะ publish ว่ามีไฟล์ครบ, ไม่มี tooling หลุด, และ version ใน README/CHANGELOG ตรงกัน |
| `npm run readme` | sync จำนวน reference/template และ version pin ใน README จาก tag ล่าสุดและ `package.json` |
| `npm run changelog -- 1.0.9` | สร้างหรือเติม section changelog จาก commits ตั้งแต่ tag ล่าสุด (เพิ่ม `--dry-run` เพื่อดูผลก่อน) |
| `npm run release -- patch` | bump version → อัปเดต changelog/README → commit → สร้าง tag → push (`major`, `minor`, `patch`, หรือ version ตรง ๆ; เพิ่ม `--dry-run` ได้) |
| `npm run publish:npm` | preflight (changelog, tag, check-skill, npm auth) แล้ว `npm publish --access public` (`--dry-run`, `--otp <code>` ได้; ถ้าตั้ง `NPM_TOKEN` ใน env จะใช้ token นั้นแทน `~/.npmrc`) |

ปกติใช้แค่ `npm run release` แล้วตามด้วย `npm run publish:npm` — script ที่เหลือมีไว้
เมื่อต้อง sync เอกสารหรือตรวจก่อน commit และ `npm run check` จะถูกรันใน CI
ทุก push และ pull request ส่วน `prepublishOnly` บังคับรัน `npm run lint` และ
`npm test` ก่อน `npm publish` ทุกครั้ง

### Publish ไป npm อัตโนมัติ

[`publish-npm.yml`](.github/workflows/publish-npm.yml) รันเมื่อ push ไป `main`
(รวมถึง merge) หรือสั่งมือจาก Actions:

- อ่าน version จาก `package.json` แล้วเทียบกับ npm ถ้า publish ไปแล้วจะข้าม
  ทำให้ push ปกติไม่ล้มและ publish ซ้ำไม่ได้
- ถ้ายังไม่มี version นี้ จะรัน `npm run lint` และ `npm test` ก่อน
  ถ้าไม่ผ่านจะหยุดทันทีและไม่ publish
- หลัง lint/test ผ่าน จะรัน `npm run publish:npm -- --allow-untagged`
  พร้อม token จาก secret
- ต้องมี **secret** ชื่อ `NPM_TOKEN` เป็น granular token ของแพ็กเกจ
  `modern-web-unslop` สิทธิ์ **Read and write** และเปิด **Bypass 2FA** สำหรับ CI
- workflow ประกาศ `environment: NPM_TOKEN` ไว้แล้ว จึงอ่าน secret จาก
  **Environment** ชื่อ `NPM_TOKEN` ได้ (Settings → Environments → `NPM_TOKEN`
  → **Environment secrets**) ถ้าเก็บเป็น repository secret ก็ใช้ได้เช่นกัน
- ต้องเก็บเป็น **Secret ไม่ใช่ Variable** — variable ถูกเก็บแบบไม่เข้ารหัส
  และไม่ถูก mask ใน log จึงอาจทำให้ token รั่วได้ workflow จะหยุดพร้อม error
  บอกถ้าพบว่าตั้งเป็น variable
- ถ้า secret หายหรือ token หมดอายุ workflow จะหยุดที่ step `Require an npm token`
  ก่อนแตะ registry
- `--allow-untagged` ทำให้ publish ได้แม้ยังไม่ push tag; ถ้าต้องการผูกกับ
  release tag ให้รัน `npm run release` (สร้าง tag ให้) แล้ว push tag ไปด้วย

ลำดับที่แนะนำ: bump version → merge ไป `main` → workflow publish ให้เอง

### ตรวจความปลอดภัยของ repository

[`.github/workflows/security-scan.yml`](.github/workflows/security-scan.yml)
รันทุก push ไป `main`, pull request, รายสัปดาห์ และสั่งมือได้ แบ่งเป็น 4 งาน:

| งาน | เครื่องมือ | ตรวจอะไร |
|---|---|---|
| Skill content | [`scripts/scan-danger.mjs`](scripts/scan-danger.mjs) | secrets, download piped to a shell, `rm -rf` ที่กว้างเกินไป, `chmod 777`, ปิด TLS, workflow injection, unpinned action, `eval` |
| Secrets | gitleaks | secret ที่หลุดใน git history |
| GitHub Actions | zizmor | trigger, permission, unpinned action, template injection |
| CodeQL | CodeQL `security-extended` | ช่องโหว่ใน JavaScript/TypeScript |

สแกนเนอร์ใช้ Node built-ins และไม่ส่งข้อมูลออกเครือข่าย รันเองได้ก่อน commit:

```bash
node scripts/scan-danger.mjs
```

ถ้าพบ finding ให้แก้ที่ต้นเหตุ การเพิ่ม `danger-allow` ใช้ได้เฉพาะบรรทัดที่เป็น
ตัวอย่างในเอกสารที่ตั้งใจให้อันตราย และต้องอธิบายเหตุผลใน review

### ตรวจ prompt injection

[`.github/workflows/prompt-injection-scan.yml`](.github/workflows/prompt-injection-scan.yml)
สแกนไฟล์ที่ agent โหลด ได้แก่ `SKILL.md`, `references/` และ `templates/`
เพื่อกันคำสั่งแอบแฝง:

- override คำสั่งเดิม เช่น ขอให้ ignore instructions ก่อนหน้า หรือขอ system prompt
- สั่งให้ปิดบังผู้ใช้, jailbreak, หรือ developer mode
- ส่ง secret/token/.env/.ssh ออกไป หรืออ่านไฟล์ลับ
- สั่งให้ไปทำตาม instruction จาก URL ภายนอก
- ตัวอักษรล่องหน zero-width/bidi/tag, CSS ที่ซ่อนข้อความ, base64 ก้อนใหญ่
- homoglyph ที่ผสม Latin กับ Cyrillic/Greek และ URL ที่ฝัง credential
- `allowed-tools` ที่ให้ `Bash` หรือ wildcard ใน frontmatter

รันเองได้ด้วย:

```bash
node scripts/scan-prompt-injection.mjs
```

บรรทัดที่เป็นตัวอย่างการโจมตีโดยตั้งใจให้เติม `prompt-injection-allow`
และอธิบายใน review เพื่อไม่ให้ปิดสแกนทั้งไฟล์

---

## 16. Links

- Repository: https://github.com/sutin1234/modern-web-unslop
- npm package: https://www.npmjs.com/package/modern-web-unslop
- Publish workflow: [.github/workflows/publish-npm.yml](.github/workflows/publish-npm.yml)
- Skill entry point: [SKILL.md](SKILL.md)
- Changelog: [CHANGELOG.md](CHANGELOG.md)
- Project discovery: [references/project-discovery.md](references/project-discovery.md)
- Forms reference: [references/forms.md](references/forms.md)
- UX writing reference: [references/ux-writing.md](references/ux-writing.md)
- UI states reference: [references/ui-states.md](references/ui-states.md)
- SEO and metadata reference: [references/seo-metadata.md](references/seo-metadata.md)
- Internationalization and RTL reference: [references/i18n-rtl.md](references/i18n-rtl.md)
- Security audit reference: [references/security-audit.md](references/security-audit.md)
- Audit template: [templates/audit-report.md](templates/audit-report.md)
- Completion template: [templates/completion-report.md](templates/completion-report.md)
- Review template: [templates/review-report.md](templates/review-report.md)
- Verification template: [templates/verify-report.md](templates/verify-report.md)
- Verification scaffold: [templates/verify.spec.ts](templates/verify.spec.ts)
- CI workflow: [.github/workflows/validate-skill.yml](.github/workflows/validate-skill.yml)
- Security workflow: [.github/workflows/security-scan.yml](.github/workflows/security-scan.yml)
- Prompt injection workflow: [.github/workflows/prompt-injection-scan.yml](.github/workflows/prompt-injection-scan.yml)
- Dangerous content scanner: [scripts/scan-danger.mjs](scripts/scan-danger.mjs)
- Prompt injection scanner: [scripts/scan-prompt-injection.mjs](scripts/scan-prompt-injection.mjs)
- License: [LICENSE](LICENSE)

---

## 17. License

MIT — ใช้ แก้ไข และต่อยอดได้ โดยเก็บ copyright notice และเงื่อนไขใน
[LICENSE](LICENSE) ไว้
