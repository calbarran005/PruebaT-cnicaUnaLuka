import { readdirSync } from "node:fs";
import { join } from "node:path";
import ExcelJS from "exceljs";

/** Busca un Excel por prefijo en data/ o en la raíz del proyecto. */
export function findExcel(prefix) {
  for (const dir of ["data", "."]) {
    const file = readdirSync(dir).find((f) => f.startsWith(prefix) && f.endsWith(".xlsx"));
    if (file) return join(dir, file);
  }
  throw new Error(`No se encontró ${prefix}*.xlsx en data/ ni en la raíz.`);
}

export async function openWorkbook(prefix) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(findExcel(prefix));
  return workbook;
}

/** Valor plano de una celda (resuelve fórmulas y texto enriquecido). */
export function cellValue(cell) {
  let v = cell.value;
  if (v && typeof v === "object" && !(v instanceof Date)) {
    if ("result" in v) v = v.result;
    else if ("richText" in v) v = v.richText.map((t) => t.text).join("");
    else if ("text" in v) v = v.text;
    else v = null;
  }
  return v === undefined || v === "" ? null : v;
}

export const toText = (v) => (v === null ? null : String(v).trim() || null);

export const toDate = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : null);

/** Acepta números y textos como "S/ 1,252". */
export function toNumber(v) {
  if (typeof v === "number") return v;
  if (v === null) return null;
  const n = Number(String(v).replace(/S\/|,|\s/g, ""));
  return Number.isFinite(n) ? n : null;
}
