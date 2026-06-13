# ย้ายทีม frontend (Claude Code) จาก PC → MacBook

## มีอะไรใน bundle นี้
| ส่วน | ของ |
|---|---|
| `agents/` | specialist agents ทั้งหมด (frontend-lead, frontend-developer, dashboard-app-dev, landing-conversion-dev, design-system-engineer, product-ux-designer, ux-writer, accessibility-qa, frontend-performance-engineer, frontend-architect + gsd-*) |
| `skills/` | skills ที่ลงเอง (gsap-*, r3f-*, ui-ux-pro-max, shadcn, tailwind-design-system, framer-motion, ckm-*, seo*, gsd-* …) |
| `CLAUDE.md` `FRONTEND-WORKFLOW.md` `COMPANY-STACK.md` | สมองหัวหน้าหน่วย frontend + stack มาตรฐาน |
| `hooks/` `get-shit-done/` `gsd-file-manifest.json` | GSD + hook scripts |
| `settings.json` `settings.local.json` | config (path ถูกแก้เป็น Mac ตอนติดตั้ง) |
| `memory/` | auto-memory |

## ไม่ได้เอามาด้วย (ตั้งใจ)
- `.credentials.json` → ต้อง `/login` ใหม่บน Mac
- `plugins/` cache → ลงใหม่ผ่าน marketplace (settings ดึงให้อัตโนมัติ)
- `sessions/ shell-snapshots/ telemetry/ cache/ file-history/` → ขยะเฉพาะเครื่อง

## วิธีติดตั้งบน MacBook
1. ลง Claude Code + Node.js ก่อน: `brew install node` แล้วลง claude ตามปกติ
2. unzip โฟลเดอร์นี้
3. เปิด Terminal เข้าโฟลเดอร์ที่ unzip แล้วรัน:
   ```bash
   bash install-on-mac.sh
   ```
   script จะ: แก้ path Windows→Mac ใน settings.json, ก๊อปทุกอย่างเข้า `~/.claude`, วาง memory, backup ไฟล์เดิม
4. เปิด `claude` → `/login`
5. plugin ลงอัตโนมัติจาก settings. ถ้าขาด รัน `/plugin` ลงเอง:
   pordee, context-mode, claude-mem, superpowers, skill-creator, frontend-design, github, vercel, microsoft-docs

## เช็คว่าสำเร็จ
- `/agents` เห็น frontend-lead ฯลฯ
- พิมพ์ `/` เห็น skill เช่น `gsap-core`, `ui-ux-pro-max`
- สั่งงาน frontend แล้วหัวหน้าหน่วยทำงาน (ดู FRONTEND-WORKFLOW.md)

## ถ้า hook error
hook script อาจมี path Windows ฝังอยู่ — ค้น:
```bash
grep -rl "C:/Users" ~/.claude/hooks/
```
แล้วแก้เป็น `$HOME/.claude` หรือ path Mac
