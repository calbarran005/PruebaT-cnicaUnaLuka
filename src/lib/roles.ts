export type Role = "admin" | "viewer";

export const ROLE_LABELS: Record<Role, string> = { admin: "Administrador", viewer: "Solo lectura" };

export interface User {
  id: number;
  username: string | null;
  email: string | null;
  name: string;
  role: Role;
  active: number;
}
