"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { addUser } from "../actions";
import { RoleSelect } from "./RoleSelect";

export function NewUserForm() {
  const [state, action, pending] = useActionState(addUser, {});

  return (
    <form action={action}>
      <div className="grid items-end gap-3 md:grid-cols-[1fr_1.3fr_12rem_auto]">
        <TextField label="Nombre" name="name" placeholder="Nombre y apellido" required />
        <TextField label="Correo de Google" name="email" type="email" placeholder="persona@gmail.com" required />
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-ink-700">Rol</span>
          <RoleSelect defaultValue="viewer" />
        </label>
        <Button type="submit" disabled={pending}>
          {pending ? "Agregando…" : "Agregar usuario"}
        </Button>
      </div>
      <p aria-live="polite" className={`mt-2 text-sm font-medium ${state.error ? "text-brand-700" : "text-emerald-700"}`}>
        {state.error ?? state.success}
      </p>
    </form>
  );
}
