// Fix the two-reviewer signature block in Thai lesson-plan docx.
// - fill empty "()" names: 1st of each pair -> LEFT name, 2nd -> RIGHT name
// - relabel left  "หัวหน้ากลุ่มสาระการเรียนรู้"          -> "หัวหน้ากลุ่มสาระการเรียนรู้ภาษาไทย"
// - relabel right "รองผู้อำนวยการโรงเรียนบ้านหนองเต่า" -> "รักษาการในตำแหน่งผู้อำนวยการสถานศึกษา"
// Usage: node fix_thai_signatures.mjs "<docxPath>" [--apply]
import { readFileSync, writeFileSync } from "node:fs";
import JSZip from "jszip";

const docxPath = process.argv[2];
const APPLY = process.argv.includes("--apply");

const LEFT_NAME  = "(นางสาวสุรีรีตน์ แสวงสุข)";
const RIGHT_NAME = "(นางสาวชนิดา กลีบแก้ว)";
const LEFT_LABEL_OLD  = "หัวหน้ากลุ่มสาระการเรียนรู้";
const LEFT_LABEL_NEW  = "หัวหน้ากลุ่มสาระการเรียนรู้ภาษาไทย";
const RIGHT_LABEL_OLD = "รองผู้อำนวยการโรงเรียนบ้านหนองเต่า";
const RIGHT_LABEL_NEW = "รักษาการในตำแหน่งผู้อำนวยการสถานศึกษา";

const zip = await JSZip.loadAsync(readFileSync(docxPath));
let xml = await zip.file("word/document.xml").async("string");

// guard: if already relabelled, the LEFT_LABEL_NEW will be present -> skip to avoid double-append
const alreadyDone = xml.includes(LEFT_LABEL_NEW);

const countEmpty = (xml.match(/\(\)/g) || []).length;
const countLeftLbl = (xml.split(LEFT_LABEL_OLD).length - 1);
const countRightLbl = (xml.split(RIGHT_LABEL_OLD).length - 1);

console.log(`FILE: ${docxPath.split(/[\\/]/).pop()}`);
console.log(`  "()" count=${countEmpty} | leftLabel="${LEFT_LABEL_OLD}" x${countLeftLbl} | rightLabel x${countRightLbl} | alreadyDone=${alreadyDone}`);

if (!APPLY) {
  console.log(`  [dry-run] expect "()" even & = 2 x rightLabel(${countRightLbl}) -> ${countEmpty === 2*countRightLbl ? "OK pairing" : "CHECK!"}`);
  process.exit(0);
}
if (alreadyDone) { console.log("  SKIP: already applied"); process.exit(0); }

// 1) names: replace "()" alternately L,R,L,R...
let n = 0;
xml = xml.replace(/\(\)/g, () => (n++ % 2 === 0 ? LEFT_NAME : RIGHT_NAME));
// 2) labels (left first because RIGHT label is independent string)
xml = xml.split(LEFT_LABEL_OLD).join(LEFT_LABEL_NEW);
xml = xml.split(RIGHT_LABEL_OLD).join(RIGHT_LABEL_NEW);

zip.file("word/document.xml", xml);
const buf = await zip.generateAsync({ type: "nodebuffer" });
writeFileSync(docxPath, buf);
console.log(`  APPLIED: ${n} names filled (${Math.ceil(n/2)} left, ${Math.floor(n/2)} right), labels relabelled.`);
