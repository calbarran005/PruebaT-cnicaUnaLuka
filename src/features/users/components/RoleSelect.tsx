import { ROLE_LABELS, type Role } from "@/lib/roles";

export function RoleSelect({ defaultValue = "viewer" }: { defaultValue?: Role }) {
  return (
    <select name="role" aria-label="Rol" defaultValue={defaultValue} className="min-h-11 rounded-full border border-line bg-surface px-3 text-sm">
      {Object.entries(ROLE_LABELS).map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}
