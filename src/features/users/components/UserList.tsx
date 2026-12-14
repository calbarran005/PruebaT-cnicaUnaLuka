"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Pagination } from "@/components/ui/Pagination";
import { ROLE_LABELS, type Role, type User } from "@/lib/roles";
import { UserRow } from "./UserRow";

type Filter = Role | "all";

const PAGE_SIZE = 10;

const FILTERS: [Filter, string][] = [["all", "Todos"], ["admin", ROLE_LABELS.admin], ["viewer", ROLE_LABELS.viewer]];

/** Ignora mayúsculas y tildes: "rios" encuentra "Ríos". */
const normalize = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function UserList({ users, currentUserId }: { users: User[]; currentUserId: number }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  const term = normalize(search.trim());
  const visible = users.filter(
    (u) => (filter === "all" || u.role === filter) && normalize(`${u.name} ${u.email ?? ""} ${u.username ?? ""}`).includes(term),
  );
  const pages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const current = Math.min(page, pages); // la lista puede acortarse al guardar cambios
  const start = (current - 1) * PAGE_SIZE;
  const shown = visible.slice(start, start + PAGE_SIZE);

  return (
    <Card className="!p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-4 sm:px-6">
        <input
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Buscar por nombre, correo o código"
          aria-label="Buscar usuarios"
          className="min-h-11 w-full rounded-full border border-line bg-surface px-4 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100 sm:w-80"
        />
        <div role="group" aria-label="Filtrar por rol" className="flex gap-1">
          {FILTERS.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => {
                setFilter(value);
                setPage(1);
              }}
              className="cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold text-ink-700 hover:bg-brand-50 aria-pressed:bg-unaluka-yellow aria-pressed:text-ink-900"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <ul className="divide-y divide-line">
        {shown.map((user) => (
          <UserRow key={user.id} user={user} isSelf={user.id === currentUserId} />
        ))}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-6">
        <p className="text-xs text-ink-600">
          {visible.length
            ? `${start + 1}–${start + shown.length} de ${visible.length} usuarios`
            : "Ningún usuario coincide con la búsqueda."}
        </p>
        <Pagination page={current} pages={pages} onChange={setPage} />
      </div>
    </Card>
  );
}
