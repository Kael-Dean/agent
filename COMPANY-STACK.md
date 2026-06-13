# Company Stack — มาตรฐานเทคโนโลยีบริษัท (Frontend-first web agency)

> ตัดสินใจ มิ.ย. 2026. ใช้กับงานทุกประเภท: landing page, e-commerce/POS, ระบบ HR, เว็บองค์กร + dashboard/รายงาน.
> ผู้ใช้ยืนยันแล้วว่าใช้ **Next.js + Tailwind** อยู่ — ส่วนที่เหลือเลือกให้ทันสมัย + ประสิทธิภาพสูง + DX ดี + เหมาะตลาดไทย.
> หลักการ: ยึด ecosystem เดียว (TypeScript + Next + Vercel) ให้ทีมเล็กส่งงานได้เร็วและสม่ำเสมอ.
> **ก่อนเริ่มโปรเจกต์ลูกค้าทุกครั้ง: สำรวจ repo เดิมก่อน — ถ้าลูกค้าบังคับ stack อื่น ให้ทำตามลูกค้า ไม่ลากของใหม่ทับ.**

## 1. Foundation (แกนหลัก)
| ด้าน | เลือก | เหตุผลสั้น ๆ |
|---|---|---|
| Framework | **Next.js (App Router, เวอร์ชันล่าสุด)** | ใช้อยู่แล้ว, SSR/ISR/RSC, deploy บน Vercel ลื่น |
| Language | **TypeScript (strict)** | type-safe ทั้งทีม, ลดบั๊ก |
| Styling | **Tailwind CSS v4** | ใช้อยู่แล้ว, utility-first, เร็ว |
| Components | **shadcn/ui** (Radix UI primitives) | เป็นเจ้าของโค้ด, accessible, customize ได้เต็ม |
| Icons | **lucide-react** | เข้ากับ shadcn, ครบ, เบา |
| Animation (UI) | **Framer Motion** | component motion / micro-interaction / entrance (ค่าเริ่มต้น) |
| Animation (scroll/timeline) | **GSAP + ScrollTrigger** (GreenSock) · `gsap` + `@gsap/react` | scroll storytelling, pin/parallax/scrub, SplitText, timeline ซับซ้อน |
| 3D / WebGL | **React Three Fiber + Three.js** · `three` + `@react-three/fiber` + `@react-three/drei` + `@react-three/postprocessing` | hero 3D, product showcase, shader effects |
| Fonts | **next/font** (self-host) + ฟอนต์ไทยจริง เช่น Anuphan / IBM Plex Sans Thai / LINE Seed | รองรับไทย, ไม่เสีย CLS |

## 2. Forms & Validation
- **React Hook Form + Zod** — ฟอร์มเร็ว, validation type-safe
- Zod schema ใช้ร่วม frontend/backend (single source of truth)

## 3. Data & State
| ด้าน | เลือก |
|---|---|
| Server data | **Next.js Server Components + Server Actions** (ค่าเริ่มต้น) |
| Client server-state | **TanStack Query** (dashboard ที่ดึง/cache/refetch เยอะ) |
| Client UI state | **Zustand** (เมื่อ state ซับซ้อน), Context (เมื่อง่าย) — เลี่ยง Redux |
| Tables | **TanStack Table** (headless) |
| Charts | **Recharts** (ผ่าน shadcn charts) |

## 4. Backend / Database
- **PostgreSQL** — serverless ผ่าน **Neon** หรือ **Supabase** (เข้ากับ Vercel)
- ORM: **Drizzle ORM** — type-safe, เบา, เร็ว, เหมาะ serverless (ทางเลือกที่ ergonomic กว่า: Prisma)
- API: **Server Actions + Route Handlers** เป็นหลัก (ใช้ tRPC เฉพาะเมื่อมี client แยกที่ต้อง type-safe ข้ามเครือข่าย)

## 5. Auth
- **ค่าเริ่มต้น: Clerk** — เร็ว, มี organizations / RBAC / multi-tenant สำเร็จรูป (เหมาะ HR/POS ที่มีหลาย role หลายสาขา)
- **เมื่อต้องการ self-host / ลูกค้าถือข้อมูลเอง: Better Auth** (modern, type-safe, open) หรือ Auth.js

## 6. Content / CMS (เว็บที่ลูกค้าต้องแก้เนื้อหาเองได้)
- **ค่าเริ่มต้น: Payload CMS** — TS-native, self-host, อยู่ใน Next ได้, ไม่มีค่า per-seat
- **งาน content หนัก/ทีม editor: Sanity**

## 7. Payments (e-commerce / POS — บริบทไทย)
- **ไทย: Opn Payments (Omise) + PromptPay/QR** — เจ้าตลาดไทย, รองรับบัตร+พร้อมเพย์
- **International: Stripe**

## 8. i18n / Email / Analytics
- i18n: **next-intl** (ไทย/อังกฤษ, เข้ากับ App Router)
- Email: **Resend + React Email**
- Analytics: **Vercel Analytics** + **PostHog** (product analytics + A/B test — เข้ากับ skill cro/ab-testing)

## 9. Tooling & Delivery
| ด้าน | เลือก |
|---|---|
| Package manager | **pnpm** (เร็ว, ประหยัด disk, ดีกับ monorepo) |
| Monorepo | **Turborepo** (เมื่อมี ≥2 โปรเจกต์ share โค้ด หรือมี design system กลาง) |
| Lint / Format | **ESLint** (+ next config + `eslint-plugin-jsx-a11y`) + **Prettier** (ทางเลือกเร็วกว่า: Biome) |
| Testing | **Vitest** (unit) + **Playwright** (e2e) |
| CI/CD + Hosting | **Vercel** + **GitHub Actions** (quality gate: lint→typecheck→build→test→Lighthouse/CWV) |

## 10. โครงสร้าง monorepo มาตรฐาน
```
apps/*          เว็บลูกค้าแต่ละตัว (Next.js)
packages/ui     component library กลาง (shadcn-based)
packages/tokens design tokens (primitive→semantic→component, OKLCH)
packages/config eslint/prettier/tailwind/tsconfig presets
```

---
**เจ้าของเอกสาร:** `frontend-architect` (อัปเดตเมื่อมาตรฐานเปลี่ยน). agent ทุกตัวอ้างเอกสารนี้เป็น stack มาตรฐาน.
