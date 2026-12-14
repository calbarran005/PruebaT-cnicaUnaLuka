import { mkdirSync, readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { readControlEntries } from "./control.mjs";
import { readOrderLines } from "./orders.mjs";

mkdirSync("data", { recursive: true });

console.log("Leyendo Excel...");
const [lines, entries] = await Promise.all([readOrderLines(), readControlEntries()]);

const db = new DatabaseSync("data/ventas.db");
db.exec("BEGIN");
db.exec(readFileSync(new URL("./schema.sql", import.meta.url), "utf8"));

function insertAll(table, rows) {
  const columns = Object.keys(rows[0]);
  const statement = db.prepare(
    `INSERT INTO ${table} (${columns.join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`,
  );
  for (const row of rows) statement.run(...columns.map((c) => row[c]));
}
insertAll("order_lines", lines);
insertAll("control_entries", entries);

// Cuentas iniciales: un administrador y un usuario de solo lectura por vendedor con código.
const addUser = db.prepare("INSERT OR IGNORE INTO users (username, name, role) VALUES (?, ?, ?)");
addUser.run("ADMIN", "Administrador", "admin");
const sellers = db
  .prepare("SELECT codigo, MAX(vendedor) AS vendedor FROM order_lines WHERE codigo IS NOT NULL AND vendedor IS NOT NULL GROUP BY codigo")
  .all();
for (const s of sellers) addUser.run(s.codigo.toUpperCase(), s.vendedor, "viewer");

db.exec("COMMIT");
db.close();

console.log(`Listo: ${lines.length} líneas de pedido, ${entries.length} registros de control, ${sellers.length} vendedores.`);
