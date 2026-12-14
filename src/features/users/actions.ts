"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/features/auth/session";
import { createUser, updateUser } from "@/lib/db/users";
import type { Role } from "@/lib/roles";

export interface UserFormState {
  error?: string;
  success?: string;
}

const toRole = (value: FormDataEntryValue | null): Role => (value === "admin" ? "admin" : "viewer");

export async function addUser(_previous: UserFormState, form: FormData): Promise<UserFormState> {
  await requireAdmin();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const name = String(form.get("name") ?? "").trim();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Ingresa un nombre y un correo válido." };
  if (!createUser(email, name, toRole(form.get("role")))) return { error: "Ese correo ya está registrado." };
  revalidatePath("/usuarios");
  return { success: `${email} ya puede ingresar con Google.` };
}

export async function saveUser(id: number, role: Role, active: boolean): Promise<UserFormState> {
  const admin = await requireAdmin();
  if (!Number.isInteger(id)) return { error: "Usuario no válido." };
  // Un administrador no puede quitarse el acceso a sí mismo.
  if (id === admin.id) return { error: "No puedes cambiar tus propios permisos." };
  updateUser(id, role === "admin" ? "admin" : "viewer", active === true);
  revalidatePath("/usuarios");
  return { success: "Permisos actualizados." };
}
