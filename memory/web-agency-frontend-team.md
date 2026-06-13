---
name: web-agency-frontend-team
description: User runs a web-dev agency; frontend agent team + default stack + installed skills
metadata: 
  node_type: memory
  type: project
  originSessionId: 7aec3291-b9d2-45be-8638-bac209dc19fd
---

ผู้ใช้เปิดบริษัทรับทำเว็บ (ตั้งแต่ ~มิ.ย. 2026) ทำเว็บทุกรูปแบบ: landing page, e-commerce/POS,
ระบบ HR, เว็บดูแลคนในองค์กร + หน้ารายงาน/dashboard. ต้องการทีม agent สาย frontend ("หน้าบ้าน").

**Stack มาตรฐานบริษัท (ตัดสินใจ+ยืนยัน มิ.ย. 2026 — ผู้ใช้ใช้ Next+Tailwind อยู่แล้ว, ที่เหลือให้ Claude เลือก):**
ฉบับเต็มที่ `C:\Users\User\.claude\COMPANY-STACK.md`. แกน: Next.js (App Router) + TS strict + Tailwind v4 +
shadcn/ui + Framer Motion; data = Drizzle ORM + PostgreSQL (Neon/Supabase) + Server Actions + TanStack Query/Table;
auth = Clerk; i18n = next-intl; CMS = Payload; payment ไทย = Opn/PromptPay; tooling = pnpm + Turborepo +
ESLint/Prettier + Vitest/Playwright; deploy = Vercel. agent ทุกตัวอ้างเอกสารนี้.

**หัวหน้าหน่วย/orchestration (สร้าง มิ.ย. 2026):** `frontend-lead` agent (`.claude/agents/frontend-lead.md`,
มี tool `Agent`+`AskUserQuestion`) = รับ brief แล้ว dispatch specialist ตาม `.claude/FRONTEND-WORKFLOW.md`
(routing matrix + ลำดับ/ขนาน + Definition of Done). ผู้ใช้ "สั่งงานไปที่หัวหน้า" → หัวหน้าแจกจ่าย.
ถ้า subagent เรียก subagent ไม่ได้ → frontend-lead คืน delegation plan ให้ session หลัก execute.
**ตั้ง auto-route แล้ว (มิ.ย. 2026):** `C:\Users\User\.claude\CLAUDE.md` (global) สั่งให้ main session สวมบท
หัวหน้าหน่วยอัตโนมัติเมื่อมีงาน frontend → dispatch specialist ตาม FRONTEND-WORKFLOW. มี override
(พิมพ์ชื่อ agent ตรง ๆ / "ทำเอง ไม่ต้องแจก" / งานไม่ใช่ frontend → ข้าม).

**Frontend agent team (Tier 1, สร้าง มิ.ย. 2026)** ที่ `C:\Users\User\.claude\agents\`:
- `frontend-architect` — tech lead: stack, monorepo, tokens, convention, quality gate, review
- `landing-conversion-dev` — สาย marketing/conversion (impeccable register=brand): landing, e-commerce, SEO, CRO
- `dashboard-app-dev` — สาย application/data (register=product): POS/HR/dashboard, ตาราง/ฟอร์ม/chart
- `design-system-engineer` — component library + design tokens กลางข้ามโปรเจกต์
- `frontend-developer` (มีอยู่เดิม) — generalist, ใช้ [[frontend-developer-skill-stack]]

**Tier 2 (สร้าง มิ.ย. 2026):**
- `product-ux-designer` — ออกแบบก่อนโค้ด: flow, IA, wireframe, design direction, ส่ง spec ให้ dev (ไม่เขียน prod code)
- `accessibility-qa` — ด่านตรวจ a11y (WCAG 2.2), responsive, quality audit ก่อน ship
- `frontend-performance-engineer` — วินิจฉัย+แก้ CWV (LCP/INP/CLS), bundle, jank ด้วยการวัดจริง
- `ux-writer` — product microcopy: error/empty state, label/CTA, onboarding, i18n (ต่างจาก landing ที่เป็น copy การตลาด)

ทดสอบ wiring แล้ว: spawn `landing-conversion-dev` ใน session เดียวกันได้เลย (ไม่ต้อง restart),
agent อ่าน skill ตาม path + นำมาใช้จริง (ยืนยันจากโค้ด Hero.tsx). ไฟล์ทดสอบ: `C:\Users\User\agent-test\`.

แต่ละ agent อ้าง skill จาก `C:\Users\User\.agents\skills\<name>\SKILL.md` (อ่านด้วย Read tool —
subagent ไม่มี Skill tool). ดู [[installed-frontend-skills]] สำหรับรายการ skill ที่ติดตั้ง.
