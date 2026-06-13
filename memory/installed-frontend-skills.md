---
name: installed-frontend-skills
description: "Frontend skills installed via npx skills, with which agent uses each"
metadata: 
  node_type: memory
  type: reference
  originSessionId: 7aec3291-b9d2-45be-8638-bac209dc19fd
---

Skill ติดตั้งผ่าน `npx skills add <repo> -g -y --skill <names เว้นวรรค>` (ไม่ใช่ comma!) →
ลงที่ `C:\Users\User\.agents\skills\<name>\SKILL.md`. ดู skill list ด้วย `npx skills ls -g`.

**ติดตั้งสำหรับทีม (มิ.ย. 2026):**
- `vercel/turborepo` → turborepo
- `wshobson/agents` → typescript-advanced-types, tailwind-design-system, kpi-dashboard-design
- `coreyhaines31/marketingskills` → seo-audit, cro, copywriting, ab-testing
- `addyosmani/web-quality-skills` → seo, core-web-vitals, performance, accessibility, best-practices, web-quality-audit
- `ibelick/ui-skills` → baseline-ui, fixing-accessibility, fixing-metadata, fixing-motion-performance
- `shadcn/ui` → shadcn

**Animation/3D (เพิ่ม มิ.ย. 2026 — ผูกเข้า landing-conversion-dev + frontend-developer):**
- `greensock/gsap-skills` (official) → gsap-core, gsap-react, gsap-scrolltrigger, gsap-timeline, gsap-plugins, gsap-performance, gsap-utils, gsap-frameworks
- `enzed/r3f-skills` → r3f-fundamentals, r3f-animation, r3f-materials, r3f-lighting, r3f-loaders, r3f-postprocessing, r3f-shaders, r3f-interaction (R3F = วิธีใช้ Three.js ใน React)
- `cloudai-x/threejs-skills` → threejs-fundamentals, threejs-shaders (engine เชิงลึก)
- หมายเหตุ: r3f-fundamentals ขึ้น Gen "High Risk" ตอนติดตั้ง แต่ตรวจแล้วเป็น false positive (โค้ดสอน R3F ธรรมดา, Socket 0 alerts)

**มีอยู่เดิม (design core):** impeccable (superset ของ frontend-design, มี register brand/product +
sub-command), ui-ux-pro-max, framer-motion, emil-design-eng, ckm-design-system, ckm-ui-styling.

หมายเหตุ: `npx skills find <query>` ค้น registry, `-l` list skill ใน repo. แหล่งคุณภาพ:
vercel, anthropics, addyosmani, shadcn, ibelick, wshobson, coreyhaines31. ดู [[web-agency-frontend-team]].
