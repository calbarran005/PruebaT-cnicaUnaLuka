import { cellValue, openWorkbook, toDate, toNumber, toText } from "./excel.mjs";

const MONTHS = ["ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO"];
const NAME_ROW = 2;
const FIRST_DATA_ROW = 5;

/**
 * Control manual de Comercial. Cada hoja mensual tiene un bloque por vendedor:
 * [fecha | DNI | monto | código de pedido | observación].
 * La fecha solo aparece en la primera venta del día y las filas TOTAL se omiten.
 */
export async function readControlEntries() {
  const workbook = await openWorkbook("control_ventas");
  const entries = [];

  for (const month of MONTHS) {
    const sheet = workbook.getWorksheet(month);
    if (!sheet) continue;

    const blocks = [];
    sheet.getRow(NAME_ROW).eachCell((cell, column) => {
      const name = toText(cellValue(cell));
      if (name) blocks.push({ name, column });
    });

    for (const { name, column } of blocks) {
      let currentDate = null;
      for (let r = FIRST_DATA_ROW; r <= sheet.rowCount; r++) {
        const at = (offset) => cellValue(sheet.getRow(r).getCell(column + offset));
        const day = at(-1);
        if (String(day).toUpperCase() === "TOTAL" || String(at(0)).toUpperCase() === "TOTAL") continue;
        currentDate = toDate(day) ?? currentDate;

        const amount = toNumber(at(1));
        const order = toText(at(2));
        if (!order && !amount) continue;

        entries.push({
          mes: month,
          vendedor: name,
          fecha: currentDate,
          dni: toText(at(0)),
          monto: amount,
          pedido: order,
          observacion: toText(at(3))?.toLowerCase() ?? null,
        });
      }
    }
  }
  return entries;
}
