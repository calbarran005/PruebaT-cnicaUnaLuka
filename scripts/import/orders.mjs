import { cellValue, openWorkbook, toDate, toNumber, toText } from "./excel.mjs";

const COLUMNS = [
  "vendedor", "codigo", "pedido", "fecha", "cliente", "canal", "estado", "sku",
  "producto", "marca", "categoria", "cantidad", "precio_unit", "total_pen",
  "medio_pago", "distrito",
];
const NUMERIC = new Set(["cantidad", "precio_unit", "total_pen"]);

/** Hoja "Detalle" del sistema anterior: una fila por producto de cada pedido. */
export async function readOrderLines() {
  const sheet = (await openWorkbook("detalle_pedidos")).getWorksheet("Detalle");
  const header = sheet.getRow(1).values.map((v) => String(v ?? "").trim());
  const index = Object.fromEntries(COLUMNS.map((c) => [c, header.indexOf(c)]));
  const missing = COLUMNS.filter((c) => index[c] < 0);
  if (missing.length) throw new Error(`Faltan columnas en Detalle: ${missing.join(", ")}`);

  const lines = [];
  sheet.eachRow((row, number) => {
    if (number === 1) return;
    lines.push(
      Object.fromEntries(
        COLUMNS.map((c) => {
          const v = cellValue(row.getCell(index[c]));
          if (c === "fecha") return [c, toDate(v)];
          return [c, NUMERIC.has(c) ? toNumber(v) : toText(v)];
        }),
      ),
    );
  });
  return lines;
}
