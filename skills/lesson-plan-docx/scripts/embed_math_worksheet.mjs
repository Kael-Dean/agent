// Embed ONE worksheet PDF as full-page floating image(s) at the END of a single-plan math docx.
// Math variant: each plan is its own docx (1 plan/1 file), so we just append after the last
// content (before the final <w:sectPr>) — no plan-boundary detection needed.
// Renders the worksheet PDF -> PNG (one per page) and injects via document.xml surgery.
// MUST run AFTER build_math_docx.mjs (which writes a fresh docx without worksheet).
// Usage: node embed_math_worksheet.mjs <planDir> <worksheetPdfPath>
import { pdf } from "pdf-to-img";
import JSZip from "jszip";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const planDir = process.argv[2];
const wsPdfPath = process.argv[3];
if (!planDir || !wsPdfPath) {
  console.error("Usage: node embed_math_worksheet.mjs <planDir> <worksheetPdfPath>");
  process.exit(1);
}
if (!existsSync(wsPdfPath)) { console.error(`ERROR: worksheet not found: ${wsPdfPath}`); process.exit(1); }

// config.json may carry a UTF-8 BOM (written by PowerShell Out-File) — strip before parse.
const cfg = JSON.parse(readFileSync(join(planDir, "config.json"), "utf8").replace(/^﻿/, ""));
const docxPath = join(planDir, cfg.outputName);
if (!existsSync(docxPath)) { console.error(`ERROR: docx not found: ${docxPath}`); process.exit(1); }

// A4 in EMU (210mm x 297mm)
const A4_W = 7559670;
const A4_H = 10692778;
const PAGE_BREAK_XML = `<w:p><w:pPr><w:jc w:val="left"/></w:pPr><w:r><w:br w:type="page"/></w:r></w:p>`;

function imageXml(relId, imgId, name, cx, cy) {
  const NS_WP = "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing";
  const NS_A = "http://schemas.openxmlformats.org/drawingml/2006/main";
  const NS_PIC = "http://schemas.openxmlformats.org/drawingml/2006/picture";
  const NS_R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  return `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="0"/></w:pPr><w:r><w:drawing><wp:anchor xmlns:wp="${NS_WP}" distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="251658240" behindDoc="0" locked="1" layoutInCell="1" allowOverlap="0"><wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionH><wp:positionV relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionV><wp:extent cx="${cx}" cy="${cy}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:wrapNone/><wp:docPr id="${imgId}" name="${name}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="${NS_A}" noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic xmlns:a="${NS_A}"><a:graphicData uri="${NS_PIC}"><pic:pic xmlns:pic="${NS_PIC}"><pic:nvPicPr><pic:cNvPr id="${imgId}" name="${name}"/><pic:cNvPicPr><a:picLocks noChangeAspect="1" noChangeArrowheads="1"/></pic:cNvPicPr></pic:nvPicPr><pic:blipFill><a:blip r:embed="${relId}" xmlns:r="${NS_R}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr bwMode="auto"><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:anchor></w:drawing></w:r></w:p>`;
}

async function main() {
  // render worksheet PDF -> PNG (one per page)
  const pngs = [];
  const doc = await pdf(wsPdfPath, { scale: 2 });
  for await (const page of doc) pngs.push(Buffer.from(page));
  console.log(`Worksheet: ${pngs.length} page(s)`);

  const zip = await JSZip.loadAsync(readFileSync(docxPath));

  // idempotency guard — if a worksheet image is already embedded, rebuild docx first.
  const docXml0 = await zip.file("word/document.xml").async("string");
  if (/name="wsheet_p\d+"/.test(docXml0)) {
    console.error("ERROR: worksheet already embedded in this docx. Re-run build_math_docx.mjs first.");
    process.exit(1);
  }

  const relsXml = await zip.file("word/_rels/document.xml.rels").async("string");
  let nextRId = Math.max(0, ...[...relsXml.matchAll(/Id="rId(\d+)"/g)].map((m) => parseInt(m[1]))) + 1;
  let nextImgId = 2000;

  const pages = pngs.map((png, i) => {
    const fileName = `wsheet_p${i + 1}.png`;
    const relId = `rId${nextRId++}`;
    zip.file(`word/media/${fileName}`, png);
    return { relId, imgId: nextImgId++, fileName, cx: A4_W, cy: A4_H };
  });

  // ensure png content-type
  let ctXml = await zip.file("[Content_Types].xml").async("string");
  if (!ctXml.includes('Extension="png"')) {
    ctXml = ctXml.replace("</Types>", `<Default Extension="png" ContentType="image/png"/></Types>`);
    zip.file("[Content_Types].xml", ctXml);
  }

  // add relationships
  let newRels = relsXml.replace("</Relationships>", "");
  for (const { relId, fileName } of pages)
    newRels += `<Relationship Id="${relId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${fileName}"/>`;
  newRels += "</Relationships>";
  zip.file("word/_rels/document.xml.rels", newRels);

  // inject worksheet pages just before the final <w:sectPr>
  const docXml = docXml0;
  const bodyMatch = docXml.match(/<w:body\b[^>]*>([\s\S]*)<\/w:body>/);
  if (!bodyMatch) throw new Error("no <w:body> found");
  const body = bodyMatch[1];
  const sectPrMatch = body.match(/<w:sectPr[\s\S]*<\/w:sectPr>\s*$/);
  const sectPr = sectPrMatch ? sectPrMatch[0] : "";
  const bodyContent = sectPr ? body.slice(0, body.length - sectPr.length) : body;

  let inject = "";
  pages.forEach((p, i) => {
    inject += PAGE_BREAK_XML; // page break before each worksheet page (1st => worksheet starts on fresh page)
    inject += imageXml(p.relId, p.imgId, `wsheet_p${i + 1}`, p.cx, p.cy);
  });

  const newDocXml = docXml.replace(
    /<w:body\b[^>]*>[\s\S]*<\/w:body>/,
    `<w:body>${bodyContent}${inject}${sectPr}</w:body>`
  );
  zip.file("word/document.xml", newDocXml);

  const outBuf = await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE", compressionOptions: { level: 6 } });
  writeFileSync(docxPath, outBuf);
  console.log(`EMBEDDED: ${docxPath} (${(outBuf.length / 1024).toFixed(0)} KB, +${pages.length} page image)`);
}

main().catch((e) => { console.error("ERROR:", e.message); console.error(e.stack); process.exit(1); });
