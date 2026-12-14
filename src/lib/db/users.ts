import { getDb } from "./client";

export type Role = "admin" | "viewer";

export interface User {
  username: string;
  name: string;
  role: Role;
}

export function findActiveUser(username: string): User | undefined {
  const row = getDb()
    .prepare("SELECT username, name, role FROM users WHERE username = ? AND active = 1")
    .get(username.trim().toUpperCase());
  return row ? ({ ...row } as unknown as User) : undefined;
}
