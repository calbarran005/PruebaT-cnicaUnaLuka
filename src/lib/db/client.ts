import { existsSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";

const DB_PATH = join(process.cwd(), "data", "ventas.db");
let database: DatabaseSync | undefined;

export function getDb(): DatabaseSync {
  if (!existsSync(DB_PATH)) throw new Error("No existe la base de datos. Ejecuta: npm run import");
  return (database ??= new DatabaseSync(DB_PATH));
}
