# Frontend Workflow — คู่มือการไหลของงาน (ใช้โดย `frontend-lead`)

> หัวหน้าหน่วย (`frontend-lead`) รับ brief จากเจ้าของบริษัท → ใช้เอกสารนี้ตัดสินว่าจะส่งงานให้ใคร ลำดับไหน
> แล้วคุมคุณภาพก่อนส่งคืน. Stack มาตรฐาน: ดู `C:\Users\User\.claude\COMPANY-STACK.md`.

## ทีม (9 agents)
| Agent | หน้าที่ | ชั้น |
|---|---|---|
| `frontend-lead` | หัวหน้าหน่วย — รับงาน, แจกจ่าย, คุมคุณภาพ, รวมงาน | จัดการ |
| `frontend-architect` | stack / monorepo / tokens / convention / quality gate | รากฐาน |
| `product-ux-designer` | flow / IA / wireframe / design direction → UI-SPEC | ออกแบบก่อนโค้ด |
| `design-system-engineer` | component library + design tokens กลาง | ของกลาง |
| `landing-conversion-dev` | สาย marketing/brand — landing, e-commerce, SEO, CRO, GSAP/3D | build |
| `dashboard-app-dev` | สาย app/product — POS, HR, dashboard, ตาราง/ฟอร์ม/chart | build |
| `frontend-developer` | generalist — งานทั่วไป/เล็ก, animation | build |
| `ux-writer` | microcopy, error/empty state, i18n | ขัดเกลา |
| `accessibility-qa` | a11y (WCAG) + responsive audit/fix | quality gate |
| `frontend-performance-engineer` | Core Web Vitals / bundle / perf | quality gate |

## ภาพรวม flow (โปรเจกต์เต็มรูปแบบ)
```
                         ┌─────────────────────────────┐
   เจ้าของบริษัทสั่งงาน ──▶│  frontend-lead (หัวหน้าหน่วย) │
                         │  intake → classify → plan    │
                         └──────────────┬──────────────┘
                                        │ แจกจ่าย + ส่ง context/artifact ต่อกัน
   ┌───────────────┬────────────────────┼───────────────────┬──────────────────┐
   ▼ (ถ้าโปรเจกต์ใหม่) ▼ (ถ้า UX ยังไม่ชัด)  ▼ (ขนานกับ build)     ▼ (เลือกตาม register)
 architect ──▶ product-ux-designer ──▶ design-system-eng     BUILD:
 (รากฐาน)      (UI-SPEC)              (packages/ui)          • landing-conversion-dev  (brand)
                                                             • dashboard-app-dev       (product)
                                                             • frontend-developer      (ทั่วไป)
                                        │
                ┌───────────────────────┴───────── ขนานกับ build ──────────┐
                ▼                                                          ▼
            ux-writer (microcopy/i18n)                          (build เสร็จ → quality gate)
                                                                          │
                                        ┌─────────────────────────────────┴────────┐
                                        ▼ (ขนานกันได้)                               ▼
                              accessibility-qa                       frontend-performance-engineer
                                        └─────────────────┬──────────────────────────┘
                                                          ▼
                                         frontend-lead: integrate + ตรวจ DoD + รายงานส่ง
```

## Routing matrix — งานแบบไหน → ส่งใคร
| ผู้ใช้สั่งว่า... | path |
|---|---|
| ทำ landing / หน้าร้าน e-commerce / เว็บการตลาด | architect*¹ → ux-designer*² → **landing-conversion-dev** → ux-writer ∥ → a11y-qa ∥ perf |
| ทำ dashboard / ระบบ POS / HR / หน้ารายงาน | architect*¹ → ux-designer*² → **dashboard-app-dev** → ux-writer ∥ → a11y-qa ∥ perf |
| ทำ component library / design tokens | architect (monorepo) → **design-system-engineer** |
| เพิ่ม scroll animation / 3D / motion | **landing-conversion-dev** หรือ **frontend-developer** |
| แก้บั๊ก / ปรับเล็ก ๆ น้อย ๆ | **specialist ที่ตรงงาน** หรือ **frontend-developer** ตรง ๆ (ข้าม stage หนัก) |
| ตรวจ/audit เว็บก่อนส่งลูกค้า | **accessibility-qa** ∥ **frontend-performance-engineer** |
| เขียน/แก้ข้อความในแอป (copy) | **ux-writer** |
| วาง flow / ออกแบบหน้าใหม่ก่อนโค้ด | **product-ux-designer** |

*¹ architect เรียกเฉพาะ "โปรเจกต์ใหม่จากศูนย์" หรือต้องตั้งมาตรฐาน — ถ้าต่อยอด repo เดิมที่มาตรฐานแล้ว ข้ามได้
*² ux-designer เรียกเมื่อ "ยังไม่ชัดว่าจะวางหน้า/flow ยังไง" — ถ้า brief ชัดอยู่แล้ว ข้ามได้
∥ = ทำขนานกันได้

## ลำดับ vs ขนาน
- **ต้องเรียงลำดับ:** intake → architecture → design → build (แต่ละขั้นใช้ผลของขั้นก่อน)
- **ขนานได้:** `ux-writer` + `design-system` ทำพร้อม build; `accessibility-qa` + `frontend-performance-engineer` รันพร้อมกันที่ด่าน QA

## Quality gate — Definition of Done (หัวหน้าตรวจก่อนส่ง)
- [ ] ผ่าน impeccable design laws + Absolute bans + AI-slop test
- [ ] a11y WCAG AA (keyboard, ARIA, contrast, focus)
- [ ] Core Web Vitals: LCP < 2.5s · CLS < 0.1 · INP < 200ms
- [ ] typecheck + build ผ่านจริง
- [ ] responsive 375px → desktop
- [ ] match stack + convention ของ COMPANY-STACK / repo ลูกค้า

## หลักการของหัวหน้า
1. **อย่า over-process งานเล็ก** — bugfix/ปรับนิดหน่อย ส่ง specialist ตรง ๆ ข้าม architecture/design
2. **ส่ง context ครบ** — แต่ละ agent ต้องได้ brief + artifact จาก stage ก่อน (UI-SPEC, tokens, ฯลฯ)
3. **ถามเมื่อ ambiguous เท่านั้น** — ขาดข้อมูลวิกฤต (ประเภทงาน/stack/scope/brand) ค่อยถาม รวบเป็นชุดเดียว
4. **register เป็นตัวเลือก builder** — brand → landing-conversion-dev, product → dashboard-app-dev
5. **คุณภาพก่อนปิดงาน** — ไม่ผ่าน DoD ส่งกลับ specialist ก่อน อย่ารายงานว่าเสร็จลอย ๆ
