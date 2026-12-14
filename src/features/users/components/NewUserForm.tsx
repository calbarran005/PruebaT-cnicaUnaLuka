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
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-48 flex-1">
          <TextField label="Nombre" name="name" required />
        </div>
        <div className="min-w-56 flex-1">
          <TextField label="Correo de Google" name="email" type="email" required />
        </div>
        <RoleSelect />
        <Button type="submit" disabled={pending}>
          Agregar
        </Button>
      </div>
      <p aria-live="polite" className={`mt-3 text-sm font-medium ${state.error ? "text-brand-700" : "text-ink-600"}`}>
        {state.error ?? state.success}
      </p>
    </form>
  );
}
