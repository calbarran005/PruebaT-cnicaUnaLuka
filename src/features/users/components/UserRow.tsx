"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { ROLE_LABELS, type Role, type User } from "@/lib/roles";
import { saveUser, type UserFormState } from "../actions";
import { RoleSelect } from "./RoleSelect";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

export function UserRow({ user, isSelf }: { user: User; isSelf: boolean }) {
  const [role, setRole] = useState<Role>(user.role);
  const [active, setActive] = useState(Boolean(user.active));
  const [state, setState] = useState<UserFormState>({});
  const [pending, startTransition] = useTransition();
  const changed = role !== user.role || active !== Boolean(user.active);

  function save() {
    startTransition(async () => setState(await saveUser(user.id, role, active)));
  }

  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-4 sm:px-6 md:grid-cols-[1fr_12rem_8rem_8rem]">
      <div className="col-span-2 flex min-w-0 items-center gap-3 md:col-span-1">
        <span aria-hidden className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold ${user.active ? "bg-brand-50 text-brand-700" : "bg-canvas text-ink-600"}`}>
          {initials(user.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate font-bold">
            {user.name}
            {isSelf && <span className="ml-2 rounded-full bg-unaluka-yellow px-2 py-0.5 text-xs">Tú</span>}
          </p>
          <p className="truncate text-sm text-ink-600">{user.email ?? `Código ${user.username}`}</p>
          <p aria-live="polite" className={`text-xs font-semibold ${state.error ? "text-brand-700" : "text-emerald-700"}`}>
            {changed ? <span className="text-ink-600">Cambios sin guardar</span> : (state.error ?? state.success)}
          </p>
        </div>
      </div>

      {isSelf ? (
        <p className="text-sm font-semibold text-ink-600 col-span-2 md:col-span-3">{ROLE_LABELS[user.role]} · no puedes cambiar tus propios permisos</p>
      ) : (
        <>
          <RoleSelect value={role} disabled={pending} onChange={(e) => setRole(e.target.value as Role)} />
          <button
            type="button"
            role="switch"
            aria-checked={active}
            aria-label={`Acceso de ${user.name}`}
            disabled={pending}
            onClick={() => setActive(!active)}
            className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold"
          >
            <span className={`flex h-6 w-11 items-center rounded-full p-0.5 transition ${active ? "justify-end bg-emerald-600" : "justify-start bg-ink-600/40"}`}>
              <span className="size-5 rounded-full bg-white shadow" />
            </span>
            {active ? "Activo" : "Inactivo"}
          </button>
          <Button type="button" variant="accent" disabled={!changed || pending} onClick={save} className="col-span-2 disabled:cursor-default md:col-span-1">
            {pending ? "Guardando…" : "Guardar"}
          </Button>
        </>
      )}
    </li>
  );
}
