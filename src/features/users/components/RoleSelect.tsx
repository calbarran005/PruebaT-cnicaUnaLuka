import type { SelectHTMLAttributes } from "react";
import { ROLE_LABELS } from "@/lib/roles";

export function RoleSelect(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      name="role"
      aria-label="Rol"
      className="min-h-11 w-full rounded-full border border-line bg-surface px-4 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100 disabled:opacity-60"
      {...props}
    >
      {Object.entries(ROLE_LABELS).map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}
