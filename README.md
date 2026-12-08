# Modern Web Unslop

Skill สำหรับ agent ที่ช่วยให้งานเว็บสมัยใหม่ **ถูกต้อง เข้าใจง่าย เข้าถึงได้ และไม่ over-engineer**
โดยเฉพาะโปรเจกต์ที่ใช้ Svelte 5, SvelteKit, React, Next.js, Vue, Angular, AnalogJS,
TypeScript, Bun, modern CSS และ browser platform APIs

แนวคิดหลัก: จำนวนโค้ดที่มากขึ้น, abstraction ที่มากขึ้น, dependency ที่มากขึ้น
หรือ decoration ที่มากขึ้น **ไม่เท่ากับงานที่ดีขึ้น**

---

## Skill นี้มีอะไรบ้าง

```
modern-web-unslop/
├── SKILL.md                    # แกนหลัก: หลักการ, workflow 5 ขั้น, กฎคุณภาพ
├── references/                 # เอกสารเชิงลึก 19 หัวข้อ (โหลดเฉพาะที่เกี่ยว)
├── templates/
│   ├── audit-report.md         # รูปแบบรายงาน audit + scorecard
│   └── verify-report.md        # รูปแบบรายงานผล verify UI ด้วย Playwright
└── README.md
```

### SKILL.md

ประกอบด้วย:

- **Operating principles 8 ข้อ** — เข้าใจก่อนแก้, แก้ปัญหาจริง, เลือกวิธีเล็กที่สุด,
  เคารพ convention, ใช้ platform ให้คุ้ม, รักษา behavior, ห้ามกุผลการทดสอบ, อธิบาย trade-off
- **Workflow 5 ขั้น** — Discover → Plan → Implement → Review → Verify
- **Quality rules** แยกตามด้าน พร้อมลิงก์ไป reference ที่เกี่ยวข้อง
- **Anti-slop decision test** 6 คำถามก่อนเพิ่มอะไรลงโปรเจกต์
- **Audit mode** — ตรวจและรายงานก่อนแก้
- **Completion report** — สรุปสิ่งที่เปลี่ยน, check ที่รันจริง, ข้อจำกัด

### References (19 ไฟล์)

| หมวด | ไฟล์ | ใช้เมื่อไหร่ |
|---|---|---|
| แกนคุณภาพ | [code-quality.md](references/code-quality.md) | ตรวจความอ่านง่าย, type, error handling, boundary |
| แกนคุณภาพ | [architecture.md](references/architecture.md) | ตัดสินใจเรื่อง abstraction, module boundary, state ownership |
| แกนคุณภาพ | [anti-patterns.md](references/anti-patterns.md) | หา AI slop และ overengineering |
| Security | [security-audit.md](references/security-audit.md) | สแกนช่องโหว่, threat model, จัดระดับ risk และรายงานหลักฐาน |
| Tooling | [eslint.md](references/eslint.md) | ตั้ง/รีวิว ESLint, flat config, typed linting |
| Tooling | [prettier.md](references/prettier.md) | ตั้ง/รีวิว Prettier และแยกหน้าที่กับ ESLint |
| ภาษา | [typescript.md](references/typescript.md) | type ที่สื่อ contract จริง, runtime validation |
| Svelte | [svelte5.md](references/svelte5.md) | runes, effect, component, reactivity |
| Svelte | [sveltekit.md](references/sveltekit.md) | routing, data loading, form actions, SSR |
| React | [react.md](references/react.md) | hooks, state, effects, memoization, server/client boundary |
| React | [nextjs.md](references/nextjs.md) | App Router, caching, Server Actions, images/fonts |
| Vue | [vue.md](references/vue.md) | Composition API, reactivity, composables, SSR |
| Angular | [angular.md](references/angular.md) | signals, standalone, templates, SSR/hydration |
| Angular | [analogjs.md](references/analogjs.md) | file-based routing, `.server.ts`, SSR/SSG, API routes |
| UI | [modern-css.md](references/modern-css.md) | layout, responsive, CSS maintainability |
| UI | [accessibility.md](references/accessibility.md) | semantic HTML, keyboard, focus, forms, motion |
| Performance | [web-performance.md](references/web-performance.md) | JS/dependency cost, network, images, rendering |
| Testing | [testing.md](references/testing.md) | เลือก test level, test behavior ไม่ใช่ implementation |
| Verification | [verify.md](references/verify.md) | รัน Playwright, assert UI, screenshot ชั่วคราวแล้วลบ |

### Templates

| ไฟล์ | ใช้เมื่อไหร่ |
|---|---|
| [audit-report.md](templates/audit-report.md) | รายงาน audit พร้อม scorecard 100 คะแนน และ finding แยก severity |
| [verify-report.md](templates/verify-report.md) | รายงานผล UI verification: flows, assertions, console/network, cleanup |

---

## Workflow

```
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

---

## การติดตั้ง

### ใช้กับ OpenCode

```bash
git clone https://github.com/sutin1234/modern-web-unslop.git \
  ~/.config/opencode/skills/modern-web-unslop
```

### ใช้กับ Claude Code

```bash
git clone https://github.com/sutin1234/modern-web-unslop.git \
  ~/.claude/skills/modern-web-unslop
```

### ใช้กับโปรเจกต์เฉพาะ

วางโฟลเดอร์นี้ใน skills directory ของ agent ที่โปรเจกต์นั้นใช้งาน
หรืออ้างอิง `SKILL.md` เป็นส่วนหนึ่งของ instructions ของโปรเจกต์

> ตรวจพาธ skills ของ harness ที่คุณใช้ก่อนติดตั้ง

---

## การเรียกใช้

Skill จะถูกโหลดอัตโนมัติเมื่อ prompt เข้าเงื่อนไขใน `description`
หรือบังคับด้วยประโยค เช่น:

- `ใช้ skill modern-web-unslop ...`
- `ทำตาม modern-web-unslop workflow ...`
- `audit ตาม modern-web-unslop ...`

### สูตร prompt ที่ได้ผลดี

```
บริบท + เป้าหมาย + ขอบเขต + ข้อจำกัด + acceptance criteria + วิธีตรวจสอบ
```

---

## ตัวอย่างการใช้งานแต่ละ use case

### 1. เขียนฟีเจอร์ใหม่

```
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

### 2. แก้บั๊กที่มีอยู่

```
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

### 3. Review code / PR

```
review การเปลี่ยนแปลงใน branch นี้แบบ modern-web-unslop
โฟกัส: unnecessary abstraction, weak types, a11y, loading/error states
รายงานเป็น finding ที่มี file:line + impact + fix ที่เล็กที่สุด
ยังไม่ต้องแก้ไฟล์ และแยก "ต้องแก้" กับ "ข้อเสนอแนะ"
```

### 4. Audit ทั้งโปรเจกต์หรือหน้าเดียว

```
audit โปรเจกต์นี้ตาม modern-web-unslop
ขอบเขต: app routes ทั้งหมด ไม่รวม generated code
ใช้ templates/audit-report.md
มี scorecard + finding ตาม severity
ตรวจ lint, typecheck, test, build จริง และระบุ checks ที่รันไม่ได้
```

```
audit หน้า checkout เท่านั้น
เน้น accessibility, error handling, และ performance ของ images/JS
ยังไม่ต้องแก้โค้ด
```

### 5. Refactor / ลด overengineering

```
refactor โมดูลนี้ให้เรียบง่ายขึ้นโดยไม่เปลี่ยน behavior
เป้าหมาย: ลบ wrapper ที่ไม่มีประโยชน์, รวม logic ซ้ำ, ทำให้ data flow อ่านง่าย
ข้อจำกัด: ห้ามเปลี่ยน public API และห้ามเพิ่ม dependency
ต้องมี test ยืนยัน behavior เดิมก่อนและหลัง
```

### 6. Performance

```
ปรับ performance หน้า product listing
เริ่มจากวัดก่อน: build size, Lighthouse, network waterfall
เสนอเฉพาะสิ่งที่วัดแล้วเห็นผล และบอก trade-off
อย่า optimize แบบเดา
```

### 7. Accessibility

```
ตรวจ accessibility ของฟอร์มนี้ตาม WCAG 2.2
โฟกัส keyboard flow, focus management, labels, error association
แก้เฉพาะ defect ที่ยืนยันได้ และบอกสิ่งที่ทดสอบด้วย screen reader ไม่ได้
```

### 8. Testing

```
เพิ่ม test สำหรับ flow ชำระเงิน
เลือก test level ที่ให้ความมั่นใจมากที่สุดโดยไม่ brittleness
ครอบ success, validation error, และ network failure
รัน test จริงแล้วรายงานผล
```

### 9. UI Verification ด้วย Playwright

```
verify หน้า login ด้วย Playwright ตาม modern-web-unslop
- รัน flow จริงใน browser
- assert ผู้ใช้เห็นข้อความ/ปลายทางที่ถูกต้อง
- ถ่าย screenshot เฉพาะ state สำคัญ
- ตรวจ console error และ failed requests
- ลบ screenshot/trace/spec ชั่วคราว แล้วยืนยัน git status
รายงานตาม templates/verify-report.md
```

### 10. Framework-specific

```
[SvelteKit] ทำฟอร์มนี้ให้ใช้ progressive enhancement และทำงานได้แม้ JS ปิด
ตรวจ version ของ SvelteKit ก่อนเลือก API
```

```
[React] ลด useEffect ที่ใช้ derive state
เปลี่ยนเป็นคำนวณระหว่าง render หรือ useMemo เฉพาะที่วัดแล้วว่าคุ้ม
อธิบายว่าทำไมแต่ละ effect จึงไม่จำเป็น
```

```
[Next.js] ตรวจ caching ของหน้า catalog
บอกว่า route ไหน static/dynamic, ข้อมูล per-user ถูก cache ผิดหรือไม่
และต้อง revalidate อะไรหลัง mutation
```

```
[Angular] ย้าย state ของหน้านี้ไปใช้ signals
ใช้ computed สำหรับ derived state, effect เฉพาะ sync ภายนอก
รักษา behavior เดิมและรัน test
```

```
[Vue] ตรวจว่ามี state ซ้ำที่ควรใช้ computed แทน watcher หรือไม่
และตรวจ cleanup ของ listeners/timers
```

```
[AnalogJS] ตรวจว่า page loader อยู่ฝั่ง server ถูกต้อง
และไม่มีการรั่ว secret ไป client bundle
```

### 11. UI / Design

```
ปรับหน้า landing นี้ให้มี hierarchy และไม่เป็น template สำเร็จรูป
ใช้ typography/spacing/contrast แทน decoration
ห้ามเพิ่ม gradient/glass effect ถ้าไม่มีหน้าที่
คง content และ accessibility เดิม
```

### 12. Security audit

```
audit security ของโปรเจกต์นี้ตาม references/security-audit.md
โฟกัส authentication, authorization, input sinks, secrets, dependencies
และ framework boundaries

- ระบุ threat model และ scope
- ให้ severity + confidence (Verified/Suspected) + evidence ที่ redact แล้ว
- แยก checks ที่รันจริงกับที่ยังไม่ได้ตรวจ
- ยังไม่ต้องแก้โค้ด เว้นแต่เป็นช่องโหว่ที่ active
```

### 13. Tooling (ESLint / Prettier)

```
ตั้ง ESLint flat config สำหรับ SvelteKit + TypeScript
ใช้ recommended + typed linting เท่าที่คุ้ม
ให้ Prettier จัดการ formatting และปิด rule ที่ชนกัน
รัน lint จริงแล้วรายงานผล
```

---

## Prompt ที่ควรหลีกเลี่ยง

| Weak prompt | ปัญหา | ปรับเป็น |
|---|---|---|
| "ทำให้ UI สวยขึ้น" | ไม่มี acceptance criteria | "ปรับ hierarchy ของหน้า X โดยคง content และ a11y เดิม" |
| "เพิ่ม tests ให้ครบ" | วัดด้วยจำนวน ไม่ใช่คุณค่า | "เพิ่ม test ที่ครอบ success/error/edge ของ flow X" |
| "optimize ให้เร็วขึ้น" | ไม่มี baseline | "วัด LCP/INP ของหน้า X ก่อน แล้วเสนอ fix จากผลวัด" |
| "refactor ทั้งโปรเจกต์" | scope มหาศาล เสี่ยงพัง | "refactor เฉพาะโมดูล X โดยไม่เปลี่ยน public API" |
| "แก้ให้เป็น best practice" | คลุมเครือ ขัด convention | ระบุ stack/version/ข้อจำกัด และยึด pattern เดิม |

---

## หลักการที่สำคัญที่สุด

1. **เข้าใจก่อนเปลี่ยน** — อ่าน repo และ version จริงก่อนเลือก API
2. **แก้ปัญหาให้เล็กที่สุด** — ไม่ under-engineer และไม่ over-engineer
3. **พิสูจน์ได้** — ห้ามอ้างว่า test/build/lint ผ่านถ้าไม่ได้รัน
4. **แยก defect กับ preference** — ความชอบส่วนตัวไม่ใช่บั๊ก
5. **ลบหลักฐานชั่วคราว** — screenshot/trace/report ใช้แล้วต้องเก็บกวาด

---

## Links

- Repository: https://github.com/sutin1234/modern-web-unslop
- Skill entry point: [SKILL.md](SKILL.md)
- Audit template: [templates/audit-report.md](templates/audit-report.md)
- Verification template: [templates/verify-report.md](templates/verify-report.md)
