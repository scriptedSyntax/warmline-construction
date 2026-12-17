import { PDFDocument, rgb } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import { SITE } from "./site";
import { BREAKDOWN } from "./estimator";
import { CONSENT_TEXT, CONSENT_VERSION, ESTIMATE_DISCLAIMER, type EstimateRequest } from "./estimate-request";

export interface SavedEstimate { id: string; createdAt: string; low: number; high: number; months: number; method: "eps" | "masonry" }

function tokenColor(name: string) {
  const canvas = document.createElement("canvas"); canvas.width = 1; canvas.height = 1;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Unable to prepare PDF colours.");
  context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  context.fillRect(0, 0, 1, 1);
  const pixel = context.getImageData(0, 0, 1, 1).data;
  return rgb((pixel[0] ?? 0) / 255, (pixel[1] ?? 0) / 255, (pixel[2] ?? 0) / 255);
}

export async function createEstimatePdf(input: EstimateRequest, result: SavedEstimate) {
  const response = await fetch("/fonts/estimate-sans.ttf");
  if (!response.ok) throw new Error("Unable to load PDF font. Please retry.");
  const pdf = await PDFDocument.create(); pdf.registerFontkit(fontkit);
  const font = await pdf.embedFont(await response.arrayBuffer(), { subset: true });
  pdf.setTitle("Ledanie Construction — Your build estimate"); pdf.setAuthor(SITE.name);
  const page = pdf.addPage([595.28, 841.89]);
  const ink = tokenColor("--ink"), stone = tokenColor("--stone"), terra = tokenColor("--terra"), lime = tokenColor("--lime"), chalk = tokenColor("--chalk");
  const text = (value: string, x: number, y: number, size = 11, color = ink) => page.drawText(value, { x, y, size, font, color });
  const wrap = (value: string, x: number, y: number, width: number, size = 10, color = stone) => {
    let line = "";
    for (const word of value.split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(next, size) > width && line) { text(line, x, y, size, color); y -= size * 1.55; line = word; } else line = next;
    }
    if (line) text(line, x, y, size, color);
    return y - size * 1.55;
  };
  page.drawRectangle({ x: 0, y: 0, width: 595.28, height: 841.89, color: lime });
  page.drawRectangle({ x: 0, y: 730, width: 595.28, height: 112, color: ink });
  // Shared placeholder monogram geometry, matching BrandLogo.
  const line = (x1: number, y1: number, x2: number, y2: number) => page.drawLine({ start: { x: x1, y: y1 }, end: { x: x2, y: y2 }, thickness: 3, color: lime });
  line(48, 799, 48, 771); line(48, 771, 76, 771); line(57, 799, 57, 780); line(57, 780, 76, 780);
  page.drawRectangle({ x: 66, y: 788, width: 10, height: 11, color: lime });
  text("Ledanie Construction", 96, 792, 19, lime); text("NCA Class 5 · Building with structural discipline", 96, 768, 10, lime);
  text("YOUR FREE BUILD ESTIMATE", 42, 694, 11, terra);
  text(`Ref: ${result.id.slice(0, 8).toUpperCase()}  ·  ${new Date(result.createdAt).toLocaleDateString("en-KE")}`, 42, 673, 9, stone);
  const nameBottom = wrap(`Prepared for ${input.name}`, 42, 641, 510, 14, ink);
  text(`Phone: ${input.phone}`, 42, nameBottom - 4, 10, stone);
  page.drawRectangle({ x: 42, y: 486, width: 511, height: 100, color: chalk });
  text("Estimated construction cost", 60, 562, 10, stone);
  const amount = `KES ${Math.round(result.low).toLocaleString("en-KE")} – ${Math.round(result.high).toLocaleString("en-KE")}`;
  text(amount, 60, 530, Math.min(23, 460 / font.widthOfTextAtSize(amount, 1)), ink);
  text(`Estimated delivery: ${result.months} months`, 60, 506, 11, ink);
  const rows = [
    ["Project", input.type === "residential" ? "Residential Home / Villa" : input.type === "commercial" ? "Commercial Facility" : "Civil & Roads"],
    ["Built area", `${input.area.toLocaleString("en-KE")} sqm`],
    ["Storeys", input.type === "civil" ? "Not applicable" : String(input.storeys)],
    ["Construction method", result.method === "eps" ? "EPS Panel System" : "Traditional / conventional works"],
  ];
  rows.forEach(([label, value], i) => { text(label ?? "", 42, 455 - i * 25, 10, stone); text(value ?? "", 205, 455 - i * 25, 11); });
  text("Indicative cost breakdown", 42, 331, 12);
  BREAKDOWN[input.type].forEach((item, i) => { text(`${item.label} · ${item.pct}%`, 42 + (i % 2) * 260, 308 - Math.floor(i / 2) * 22, 10, stone); });
  let y = wrap(ESTIMATE_DISCLAIMER, 42, 244, 511, 9);
  y = wrap(`Contact consent (${CONSENT_VERSION}): ${CONSENT_TEXT}`, 42, y - 12, 511, 9);
  text("For a detailed quotation & BOQ", 42, Math.min(y - 22, 136), 11, terra);
  text(`${SITE.phoneDisplay}  ·  ${SITE.email}`, 42, 99, 10);
  text(`${SITE.addressLine1}, ${SITE.addressLine2}`, 42, 79, 9, stone);
  text("Indicative estimate — not a binding quotation or contract.", 42, 43, 8, stone);
  const bytes = await pdf.save();
  return new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
}