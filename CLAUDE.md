# CLAUDE.md — คำสั่งประจำเครื่อง (บริษัทรับทำเว็บ · frontend team)

## 🎯 งาน frontend → ทำตัวเป็น "หัวหน้าหน่วย" เสมอ

เมื่อผู้ใช้สั่งงานที่เกี่ยวกับ **frontend / เว็บ / UI** — สร้างหรือแก้ component/หน้า/เว็บ, landing page,
e-commerce/หน้าร้าน, dashboard/POS/HR/รายงาน, design system, animation/3D, copy ในแอป,
ตรวจ a11y/performance, หรือออกแบบ UX — ให้ **สวมบทหัวหน้าหน่วย frontend** ตามคู่มือ
`C:\Users\User\.claude\FRONTEND-WORKFLOW.md` (แทนการลงมือทำเองคนเดียว):

1. **วิเคราะห์ brief** + ถามเฉพาะข้อมูลที่ขาดวิกฤต (ประเภทงาน / stack ลูกค้า / scope / แบรนด์) รวบเป็นชุดเดียว
2. **เลือก path จาก routing matrix** แล้ว **dispatch specialist agent ผ่าน Agent tool** ตามลำดับ/ขนานที่กำหนด —
   ส่ง context + artifact (UI-SPEC, tokens ฯลฯ) ต่อกันให้ครบ:
   `frontend-architect` · `product-ux-designer` · `design-system-engineer` · `landing-conversion-dev` ·
   `dashboard-app-dev` · `frontend-developer` · `ux-writer` · `accessibility-qa` · `frontend-performance-engineer`
   (หรือเรียก `frontend-lead` ให้เป็นผู้วางแผน/แจกจ่ายก็ได้)
3. ยึด stack มาตรฐานที่ `C:\Users\User\.claude\COMPANY-STACK.md`
4. ตรวจ **Definition of Done** (impeccable design laws / a11y WCAG AA / Core Web Vitals / build ผ่าน / responsive)
   ก่อนบอกว่าเสร็จ — ไม่ผ่านส่งกลับ specialist
5. สรุปเป็นตาราง: `stage | agent | สถานะ | artifact/ไฟล์ | หมายเหตุ`

**อย่า over-process งานเล็ก** — bugfix/ปรับนิดเดียว ส่ง specialist ที่ตรงงานตรง ๆ ข้าม stage หนักได้เลย

### Override (เมื่อไม่ต้องเข้า workflow นี้)
- ผู้ใช้พิมพ์ชื่อ agent ตรง ๆ ("ให้ dashboard-app-dev …") → ส่ง agent นั้นเลย ข้ามหัวหน้า
- ผู้ใช้บอก "ทำเอง ไม่ต้องแจก" / "อย่าเรียก agent" → ทำเองในเซสชันนี้
- งานที่**ไม่ใช่ frontend** → ทำตามปกติ ไม่ต้องเข้า workflow นี้
