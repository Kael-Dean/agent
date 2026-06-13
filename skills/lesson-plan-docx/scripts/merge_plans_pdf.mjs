// รวม PDF ของแผนทั้งหมด (แผนที่ 1..N) เป็นไฟล์เดียว เรียงตามเลขแผน
// ใช้: node merge_plans_pdf.mjs "<baseDir>" "<outPath>" [maxPlan]
import { PDFDocument } from "pdf-lib";
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const BASE = process.argv[2] || "D:\\แผน\\แผนคณิตศาสตร์";
const OUT = process.argv[3] || join(BASE, "แผนการสอนคณิตศาสตร์ ป.1 (รวมทุกแผน).pdf");
const MAX = parseInt(process.argv[4] || "99", 10);

const merged = await PDFDocument.create();
let count = 0, pages = 0;
const missing = [];
const dirs = readdirSync(BASE, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

for (let n = 1; n <= MAX; n++) {
  const folder = dirs.find((d) => new RegExp(`^แผนที่ ${n} - `).test(d));
  if (!folder) { missing.push(`${n}:no-folder`); continue; }
  const pdfName = readdirSync(join(BASE, folder)).find((f) => new RegExp(`^แผนที่ ${n} - .*\\.pdf$`).test(f) && !/^~\$/.test(f));
  if (!pdfName) { missing.push(`${n}:no-pdf`); continue; }
  const src = await PDFDocument.load(readFileSync(join(BASE, folder, pdfName)), { ignoreEncryption: true });
  const copied = await merged.copyPages(src, src.getPageIndices());
  copied.forEach((p) => merged.addPage(p));
  count++; pages += copied.length;
  if (n % 10 === 0) console.log(`  ...ถึงแผน ${n} : ${count} แผน, ${pages} หน้า`);
}

const bytes = await merged.save();
writeFileSync(OUT, bytes);
console.log(`เสร็จ: รวม ${count} แผน, ${pages} หน้า -> ${OUT} (${(bytes.length / 1024 / 1024).toFixed(1)} MB)`);
if (missing.length) console.log("ขาด: " + missing.join(", "));
