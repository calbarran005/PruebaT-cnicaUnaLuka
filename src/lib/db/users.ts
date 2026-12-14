import type { Role, User } from "@/lib/roles";
import { getDb } from "./client";

const COLUMNS = "id, username, email, name, role, active";

// node:sqlite devuelve objetos sin prototipo, que React no puede serializar.
function toUser(row: unknown): User | undefined {
  return row ? ({ ...(row as object) } as User) : undefined;
}

export function findActiveUser(by: "id" | "username" | "email", value: string | number): User | undefined {
  return toUser(getDb().prepare(`SELECT ${COLUMNS} FROM users WHERE ${by} = ? AND active = 1`).get(value));
}

export function listUsers(): User[] {
  return getDb()
    .prepare(`SELECT ${COLUMNS} FROM users ORDER BY active DESC, role, name`)
    .all()
    .map((row) => toUser(row)!);
}

/** Devuelve false si el correo ya estaba registrado. */
export function createUser(email: string, name: string, role: Role): boolean {
  const result = getDb()
    .prepare("INSERT OR IGNORE INTO users (email, name, role) VALUES (?, ?, ?)")
    .run(email.toLowerCase(), name, role);
  return result.changes > 0;
}

export function updateUser(id: number, role: Role, active: boolean): void {
  getDb().prepare("UPDATE users SET role = ?, active = ? WHERE id = ?").run(role, active ? 1 : 0, id);
}

/** Garantiza que el correo de ADMIN_EMAIL pueda administrar el sistema. */
export function ensureAdmin(email: string, name = "Administrador"): void {
  getDb()
    .prepare(
      // El nombre de la cuenta solo reemplaza al genérico, nunca uno escrito a mano.
      `INSERT INTO users (email, name, role) VALUES (?, ?, 'admin')
       ON CONFLICT (email) DO UPDATE SET role = 'admin', active = 1,
         name = CASE WHEN users.name = 'Administrador' THEN excluded.name ELSE users.name END`,
    )
    .run(email.toLowerCase(), name);
}
