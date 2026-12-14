"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { login } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});

  return (
    <form action={action} className="space-y-4">
      <TextField
        label="Código de vendedor"
        name="username"
        placeholder="Ej. UL4"
        defaultValue={state.username}
        autoComplete="username"
        autoCapitalize="characters"
        required
      />
      <TextField label="Contraseña" name="password" type="password" autoComplete="current-password" required />
      {state.error && (
        <p role="alert" className="rounded-lg bg-brand-50 px-3 py-2 text-sm font-medium text-brand-700">
          {state.error}
        </p>
      )}
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Ingresando…" : "Ingresar"}
      </Button>
    </form>
  );
}
